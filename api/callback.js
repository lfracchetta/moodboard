// GET /api/callback → o GitHub volta pra cá; só contas autorizadas recebem a sessão.
const { ADMINS, lerCookies, cookie, origem, github } = require("./_lib");

function voltar(res, destino, cookies = []) {
  res.setHeader("Set-Cookie", [cookie("mb_state", "", { maxAge: 0 }), ...cookies]);
  res.statusCode = 302;
  res.setHeader("Location", destino);
  res.end();
}

module.exports = async (req, res) => {
  const url = new URL(req.url, origem(req));
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const esperado = lerCookies(req).mb_state;

  if (!code || !state || !esperado || state !== esperado) return voltar(res, "/admin/?erro=sessao");

  try {
    const r = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `${origem(req)}/api/callback`,
      }),
    });
    const { access_token: token } = await r.json();
    if (!token) return voltar(res, "/admin/?erro=github");

    const u = await github(token, "/user");
    const usuario = u.ok ? await u.json() : null;
    if (!usuario || !ADMINS.includes(String(usuario.login).toLowerCase())) {
      return voltar(res, "/admin/?erro=negado");
    }

    // Sessão de 8 horas. O token fica num cookie HttpOnly: o JavaScript da página nunca o vê.
    voltar(res, "/admin/", [cookie("mb_token", token, { maxAge: 60 * 60 * 8, sameSite: "Strict" })]);
  } catch (e) {
    voltar(res, "/admin/?erro=github");
  }
};
