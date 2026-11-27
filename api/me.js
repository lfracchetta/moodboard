// GET /api/me → diz quem está logado (ou 401).
const { ADMINS, REPO, BRANCH, lerCookies, github } = require("./_lib");

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  const token = lerCookies(req).mb_token;
  if (token) {
    const r = await github(token, "/user");
    if (r.ok) {
      const u = await r.json();
      if (ADMINS.includes(String(u.login).toLowerCase())) {
        res.end(JSON.stringify({ login: u.login, avatar: u.avatar_url, repo: REPO, branch: BRANCH }));
        return;
      }
    }
  }
  res.statusCode = 401;
  res.end(JSON.stringify({ erro: "não autenticado" }));
};
