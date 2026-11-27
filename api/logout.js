// GET /api/logout → encerra a sessão do admin.
const { cookie } = require("./_lib");

module.exports = (req, res) => {
  res.setHeader("Set-Cookie", cookie("mb_token", "", { maxAge: 0, sameSite: "Strict" }));
  res.statusCode = 302;
  res.setHeader("Location", "/admin/");
  res.end();
};
