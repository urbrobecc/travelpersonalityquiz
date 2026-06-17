const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { existsSync, readFileSync } = require("node:fs");
const { extname, join, normalize } = require("node:path");

loadEnvFile();

const PORT = Number(process.env.PORT || 5173);
const ROOT = __dirname;
const IMAGE_PROVIDER = (process.env.IMAGE_PROVIDER || "openai").toLowerCase();
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_IMAGE_MODEL = process.env.OPENAI_IMAGE_MODEL || "gpt-image-2";
const XAI_API_KEY = process.env.XAI_API_KEY;
const XAI_IMAGE_MODEL = process.env.XAI_IMAGE_MODEL || "grok-imagine-image-quality";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp"
};

function loadEnvFile() {
  const envPath = join(__dirname, ".env");
  if (!existsSync(envPath)) return;

  const lines = readFileSync(envPath, "utf8").split(/\r?\n/);
  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) return;

    const key = trimmed.slice(0, separatorIndex).trim();
    let value = trimmed.slice(separatorIndex + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    process.env[key] ||= value;
  });
}

function sendJson(response, status, payload) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

function providerStatus() {
  return {
    provider: IMAGE_PROVIDER,
    openai: {
      configured: Boolean(OPENAI_API_KEY),
      model: OPENAI_IMAGE_MODEL
    },
    xai: {
      configured: Boolean(XAI_API_KEY),
      model: XAI_IMAGE_MODEL,
      resolution: process.env.XAI_IMAGE_RESOLUTION || "1k"
    }
  };
}

async function readJsonBody(request) {
  const chunks = [];
  let size = 0;

  for await (const chunk of request) {
    size += chunk.length;
    if (size > 20 * 1024 * 1024) {
      throw new Error("Request is too large. Try a smaller image.");
    }
    chunks.push(chunk);
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function dataUrlToFile(dataUrl) {
  const match = /^data:(image\/(?:png|jpe?g|webp));base64,(.+)$/i.exec(dataUrl || "");
  if (!match) {
    throw new Error("Upload a PNG, JPG, or WEBP selfie before generating an AI card.");
  }

  const mimeType = match[1].toLowerCase().replace("image/jpg", "image/jpeg");
  const extension = mimeType.split("/")[1].replace("jpeg", "jpg");
  const bytes = Buffer.from(match[2], "base64");
  return {
    blob: new Blob([bytes], { type: mimeType }),
    filename: `travelquiz-selfie.${extension}`
  };
}

async function imageUrlToDataUrl(url) {
  const imageResponse = await fetch(url);
  if (!imageResponse.ok) {
    throw new Error("Generated image URL could not be fetched.");
  }
  const contentType = imageResponse.headers.get("content-type") || "image/png";
  const bytes = Buffer.from(await imageResponse.arrayBuffer());
  return `data:${contentType};base64,${bytes.toString("base64")}`;
}

async function generateWithOpenAI({ imageDataUrl, prompt }) {
  if (!OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not set. Add it to `.env` or restart with `OPENAI_API_KEY=... npm start`.");
  }

  const source = dataUrlToFile(imageDataUrl);
  console.log(`[image] provider=openai model=${OPENAI_IMAGE_MODEL} source=${source.blob.size} bytes prompt=${prompt.length} chars`);
  const form = new FormData();
  form.append("model", OPENAI_IMAGE_MODEL);
  form.append("prompt", prompt);
  form.append("image", source.blob, source.filename);
  form.append("size", "1024x1536");
  form.append("quality", process.env.OPENAI_IMAGE_QUALITY || "medium");
  form.append("output_format", "png");

  const openaiResponse = await fetch("https://api.openai.com/v1/images/edits", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`
    },
    body: form
  });

  const payload = await openaiResponse.json();
  if (!openaiResponse.ok) {
    console.log(`[image] provider=openai status=${openaiResponse.status} ok=false`);
    throw new Error(payload.error?.message || "OpenAI image generation request failed.");
  }

  const b64 = payload.data?.[0]?.b64_json;
  if (!b64) {
    console.log("[image] provider=openai status=200 ok=false reason=no_image_data");
    throw new Error("OpenAI did not return image data.");
  }

  console.log(`[image] provider=openai status=200 ok=true b64=${b64.length} chars`);

  return {
    imageDataUrl: `data:image/png;base64,${b64}`,
    model: OPENAI_IMAGE_MODEL,
    provider: "openai"
  };
}

async function generateWithXai({ imageDataUrl, prompt }) {
  if (!XAI_API_KEY) {
    throw new Error("XAI_API_KEY is not set. Add it to `.env` or restart with `XAI_API_KEY=... npm start`.");
  }

  console.log(`[image] provider=xai model=${XAI_IMAGE_MODEL} imageData=${imageDataUrl.length} chars prompt=${prompt.length} chars`);
  const xaiResponse = await fetch("https://api.x.ai/v1/images/edits", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${XAI_API_KEY}`
    },
    body: JSON.stringify({
      model: XAI_IMAGE_MODEL,
      prompt,
      image: {
        type: "image_url",
        url: imageDataUrl
      },
      resolution: process.env.XAI_IMAGE_RESOLUTION || "1k"
    })
  });

  const payload = await xaiResponse.json();
  if (!xaiResponse.ok) {
    console.log(`[image] provider=xai status=${xaiResponse.status} ok=false`);
    throw new Error(payload.error?.message || "xAI image generation request failed.");
  }

  const b64 = payload.data?.[0]?.b64_json || payload.image;
  const url = payload.data?.[0]?.url || payload.url;
  if (b64) {
    console.log(`[image] provider=xai status=200 ok=true b64=${b64.length} chars`);
    return {
      imageDataUrl: `data:image/png;base64,${b64}`,
      model: XAI_IMAGE_MODEL,
      provider: "xai"
    };
  }
  if (url) {
    console.log(`[image] provider=xai status=200 ok=true url=${url}`);
    return {
      imageDataUrl: await imageUrlToDataUrl(url),
      imageUrl: url,
      model: XAI_IMAGE_MODEL,
      provider: "xai"
    };
  }

  console.log("[image] provider=xai status=200 ok=false reason=no_image_data");
  throw new Error("xAI did not return image data.");
}

async function generateTravelerCard(request, response) {
  try {
    const body = await readJsonBody(request);
    const provider = (body.provider || IMAGE_PROVIDER).toLowerCase();
    let result;

    if (provider === "xai" || provider === "grok") {
      result = await generateWithXai(body);
    } else if (provider === "openai") {
      result = await generateWithOpenAI(body);
    } else {
      throw new Error(`Unsupported image provider: ${provider}`);
    }

    sendJson(response, 200, {
      ...result,
      requestedProvider: provider
    });
  } catch (error) {
    console.log(`[image] ok=false error="${error.message}"`);
    const status = /API_KEY is not set/.test(error.message) ? 501 : 400;
    sendJson(response, status, { error: error.message });
  }
}

async function serveStatic(request, response) {
  const url = new URL(request.url, `http://localhost:${PORT}`);
  const requestedPath = url.pathname === "/" ? "/index.html" : url.pathname;
  const filePath = normalize(join(ROOT, requestedPath));

  if (!filePath.startsWith(ROOT)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  try {
    const file = await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": mimeTypes[extname(filePath)] || "application/octet-stream"
    });
    response.end(file);
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
}

createServer((request, response) => {
  if (request.method === "GET" && request.url === "/api/provider-status") {
    sendJson(response, 200, providerStatus());
    return;
  }

  if (request.method === "POST" && request.url === "/api/generate-traveler-card") {
    generateTravelerCard(request, response);
    return;
  }

  if (request.method === "GET") {
    serveStatic(request, response);
    return;
  }

  response.writeHead(405);
  response.end("Method not allowed");
}).listen(PORT, () => {
  console.log(`TravelQuiz running at http://localhost:${PORT}`);
  console.log(`Image provider: ${IMAGE_PROVIDER}`);
  if (IMAGE_PROVIDER === "xai" || IMAGE_PROVIDER === "grok") {
    console.log(XAI_API_KEY ? `xAI image generation enabled with ${XAI_IMAGE_MODEL}` : "xAI image generation disabled until XAI_API_KEY is set");
  } else {
    console.log(OPENAI_API_KEY ? `OpenAI image generation enabled with ${OPENAI_IMAGE_MODEL}` : "OpenAI image generation disabled until OPENAI_API_KEY is set");
  }
});
