// /api/github?path=... → repassa chamadas para a API do GitHub, presas ao repositório do site.
const { REPO, lerCookies, github } = require("./_lib");

const CAMINHO_OK = /^(contents|git)\/[A-Za-z0-9._\-\/]+(\?[A-Za-z0-9._\-=&%\/]*)?$/;
const METODOS = ["GET", "POST", "PATCH"];

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  const token = lerCookies(req).mb_token;
  if (!token) { res.statusCode = 401; res.end('{"erro":"não autenticado"}'); return; }

  const caminho = new URL(req.url, "http://x").searchParams.get("path") || "";
  if (!CAMINHO_OK.test(caminho) || caminho.includes("..") || !METODOS.includes(req.method)) {
    res.statusCode = 400; res.end('{"erro":"chamada não permitida"}'); return;
  }

  let body;
  if (req.method !== "GET") body = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});

  const r = await github(token, `/repos/${REPO}/${caminho}`, { method: req.method, body });
  res.statusCode = r.status;
  res.end(await r.text());
};
