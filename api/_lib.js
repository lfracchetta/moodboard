// Funções compartilhadas pelas rotas /api (arquivos com "_" não viram rota na Vercel).

// Contas do GitHub autorizadas a entrar no /admin (separe por vírgula na variável ADMIN_USERS).
const ADMINS = (process.env.ADMIN_USERS || "lfracchetta")
  .split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

const REPO = process.env.GITHUB_REPO ||
  (process.env.VERCEL_GIT_REPO_OWNER && process.env.VERCEL_GIT_REPO_SLUG
    ? `${process.env.VERCEL_GIT_REPO_OWNER}/${process.env.VERCEL_GIT_REPO_SLUG}`
    : "lfracchetta/moodboard");

const BRANCH = process.env.GITHUB_BRANCH || "main";

function lerCookies(req) {
  const out = {};
  (req.headers.cookie || "").split(";").forEach((par) => {
    const i = par.indexOf("=");
    if (i > 0) out[par.slice(0, i).trim()] = decodeURIComponent(par.slice(i + 1).trim());
  });
  return out;
}

function cookie(nome, valor, { maxAge, sameSite = "Lax" } = {}) {
  const partes = [`${nome}=${encodeURIComponent(valor)}`, "Path=/", "HttpOnly", "Secure", `SameSite=${sameSite}`];
  if (maxAge !== undefined) partes.push(`Max-Age=${maxAge}`);
  return partes.join("; ");
}

function origem(req) {
  const proto = req.headers["x-forwarded-proto"] || "https";
  return `${proto}://${req.headers["x-forwarded-host"] || req.headers.host}`;
}

async function github(token, url, opcoes = {}) {
  return fetch(url.startsWith("http") ? url : `https://api.github.com${url}`, {
    ...opcoes,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "moodboard-admin",
      ...(opcoes.body ? { "Content-Type": "application/json" } : {}),
    },
  });
}

module.exports = { ADMINS, REPO, BRANCH, lerCookies, cookie, origem, github };
