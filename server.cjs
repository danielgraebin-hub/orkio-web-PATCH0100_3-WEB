const express = require("express");
const path = require("path");

const app = express();
const distDir = path.join(__dirname, "dist");

app.get("/env.js", (_req, res) => {
  const payload = { VITE_API_BASE_URL: process.env.VITE_API_BASE_URL || "" };
  res.setHeader("Content-Type", "application/javascript; charset=utf-8");
  res.send(`window.__ORKIO_ENV__=${JSON.stringify(payload)};`);
});

app.get("/env.js", (req, res) => {
  res.setHeader("Content-Type", "application/javascript; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  const env = {
    // Base URL da API (preferência: API_BASE_URL; fallback: VITE_API_BASE_URL; VITE_API_URL)
    API_BASE_URL: process.env.API_BASE_URL || process.env.VITE_API_BASE_URL || process.env.VITE_API_URL || "",
    // Tenant padrão (fallback: DEFAULT_TENANT)
    DEFAULT_TENANT: process.env.VITE_DEFAULT_TENANT || process.env.DEFAULT_TENANT || "public",
    APP_ENV: process.env.VITE_APP_ENV || process.env.APP_ENV || "production",
    ENABLE_COSTS: String(process.env.VITE_ENABLE_COSTS ?? "true"),
    ENABLE_APPROVALS: String(process.env.VITE_ENABLE_APPROVALS ?? "true"),
    ENABLE_UPLOADS: String(process.env.VITE_ENABLE_UPLOADS ?? "true"),
    APP_NAME: process.env.VITE_APP_NAME || "Orkio",
    SUPPORT_EMAIL: process.env.VITE_SUPPORT_EMAIL || "",
  };

  res.send(`window.__ORKIO_ENV__ = ${JSON.stringify(env)};`);
});

app.use(express.static(distDir, { index: false }));

app.get("*", (_req, res) => {
  res.sendFile(path.join(distDir, "index.html"));
});

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`[orkio-web] listening on ${port}`);
});
