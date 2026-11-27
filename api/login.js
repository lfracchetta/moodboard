// GET /api/login → manda para o GitHub pedir autorização.
const crypto = require("crypto");
const { cookie, origem } = require("./_lib");

module.exports = (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    res.statusCode = 500;
    res.end("Falta configurar GITHUB_CLIENT_ID nas variáveis de ambiente da Vercel.");
    return;
  }
  const state = crypto.randomBytes(16).toString("hex");
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${origem(req)}/api/callback`,
    scope: "public_repo",
    state,
    allow_signup: "false",
  });
  res.setHeader("Set-Cookie", cookie("mb_state", state, { maxAge: 600 }));
  res.statusCode = 302;
  res.setHeader("Location", `https://github.com/login/oauth/authorize?${params}`);
  res.end();
};
