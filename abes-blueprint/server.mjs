import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { exec } from "node:child_process";

const preferredPort = Number(process.env.PORT || 5173);
const maxPort = preferredPort + 20;
const root = process.cwd();
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".pdf": "application/pdf",
  ".svg": "image/svg+xml"
};

const server = createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host}`);
  const requested = url.pathname === "/" ? "/index.html" : url.pathname;
  const target = normalize(join(root, requested));

  if (!target.startsWith(root)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  try {
    const file = await readFile(target);
    response.writeHead(200, {
      "Content-Type": types[extname(target)] || "application/octet-stream",
      "Cache-Control": "no-store"
    });
    response.end(file);
  } catch {
    const fallback = await readFile(join(root, "index.html"));
    response.writeHead(200, { "Content-Type": types[".html"], "Cache-Control": "no-store" });
    response.end(fallback);
  }
});

const listen = (port) => {
  server.once("error", (error) => {
    if (error.code === "EADDRINUSE" && port < maxPort) {
      console.log(`Port ${port} is busy. Trying ${port + 1}...`);
      listen(port + 1);
      return;
    }

    console.error(error);
    process.exit(1);
  });

  server.listen(port, () => {
    const url = `http://localhost:${port}`;
    console.log("");
    console.log(`ABES Blueprint running at ${url}`);
    console.log("Keep this window open while using the app.");
    console.log("");
    if (process.env.OPEN_BROWSER !== "false") {
      exec(`start "" "${url}"`);
    }
  });
};

listen(preferredPort);
