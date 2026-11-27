# Moodboard: guia passo a passo

## O que tem nesta pasta

| Arquivo | Para que serve | Precisa editar? |
|---|---|---|
| `fotos.js` | Textos da página e lista de imagens | Pelo `/admin` |
| `imagens/` | Arquivos de imagem | Pelo `/admin` |
| `admin/` | Área de administração (`/admin`) | Não |
| `api/` | Login com GitHub e gravação no repositório | Não |
| `index.html`, `style.css`, `script.js` | Estrutura, visual e animações | Não |

Recursos: grade em mosaico (masonry), animação ao rolar, zoom ao passar o mouse, filtros por categoria, botão de embaralhar, 3 tamanhos de grade, tema claro/escuro, visualização ampliada (com setas do teclado e deslizar no celular).

---

## 1. Adicionar imagens e editar textos (pelo /admin)

1. Abra `https://SEU-SITE.vercel.app/admin` e clique em **Entrar com GitHub**. Só as contas listadas em `ADMIN_USERS` (hoje: `lfracchetta`) conseguem entrar.
2. **Adicionar imagens:** arraste as fotos para a área tracejada. Elas são reduzidas para no máximo 1600 px, ganham um nome simples e entram no topo do mural.
3. **Categorias (opcional):** escreva no campo de cada imagem, separando por vírgula. Elas viram os botões de filtro do site.
4. **Ordem e remoção:** use ↑ ↓ para mudar a ordem e ✕ para remover (↺ desfaz).
5. **Textos do site:** título, subtítulo, botões, contador e rodapé ficam no fim da página.
6. Clique em **Salvar e publicar**. A mudança vira um commit no GitHub e a Vercel publica sozinha em cerca de 1 minuto.

### Configuração do login (feita uma vez)

Na Vercel, em **Settings → Environment Variables**, o projeto precisa de:

| Variável | Valor |
|---|---|
| `GITHUB_CLIENT_ID` | Client ID do OAuth App do GitHub |
| `GITHUB_CLIENT_SECRET` | Client secret do mesmo OAuth App |
| `ADMIN_USERS` | Opcional. Contas autorizadas, separadas por vírgula (padrão: `lfracchetta`) |

O OAuth App é criado em GitHub → Settings → Developer settings → OAuth Apps, com **Authorization callback URL** = `https://SEU-SITE.vercel.app/api/callback`. Depois de salvar as variáveis, faça um **Redeploy**.

### Editar à mão (opcional)

O `fotos.js` está em formato JSON: aspas duplas em tudo e vírgula entre os itens (mas não depois do último). Cada imagem é `{"src":"imagens/nome.jpg","tags":["categoria"]}`; `tags` é opcional.

## 2. Ver no seu computador

Dê dois cliques no `index.html`. Ele abre no navegador. Para ver mudanças, salve o arquivo e aperte F5.

---

## 3. Publicar na Vercel

### Opção A: pelo GitHub (recomendada, atualiza sozinho)

**Criar o repositório**
1. Crie uma conta grátis em https://github.com.
2. Clique em **+** (canto superior direito) → **New repository**.
3. Dê um nome (ex.: `moodboard`), deixe **Public** e clique em **Create repository**.
4. Na página seguinte, clique no link **uploading an existing file**.
5. Arraste **o conteúdo** da pasta (`index.html`, `style.css`, `script.js`, `fotos.js` e a pasta `imagens`). Não arraste a pasta `moodboard` em si: o `index.html` precisa ficar na raiz.
6. Clique em **Commit changes**.

**Ligar na Vercel**
1. Entre em https://vercel.com → **Sign Up** → **Continue with GitHub**.
2. Clique em **Add New… → Project**.
3. Ache o repositório `moodboard` e clique em **Import**.
4. Em *Framework Preset* deixe **Other**. Não mude mais nada.
5. Clique em **Deploy**. Em uns 30 segundos aparece o link `https://moodboard-xxxx.vercel.app`.

**Para atualizar depois:** suba imagens novas e o `fotos.js` editado no GitHub (**Add file → Upload files**). A Vercel publica a nova versão sozinha em segundos.

### Opção B: pelo terminal (sem GitHub)

Precisa do Node.js instalado (https://nodejs.org, versão LTS). Dentro da pasta do moodboard, rode:

```bash
npx vercel
```

Responda às perguntas: faça login, confirme a pasta e aceite os padrões. Para publicar no endereço definitivo:

```bash
npx vercel --prod
```

---

## 4. Extras

- **Mudar o nome do link:** na Vercel, abra o projeto → **Settings → Domains** e edite para algo como `meu-moodboard.vercel.app`, ou adicione um domínio próprio.
- **Mudar as cores:** no começo do `style.css`, altere as variáveis `--fundo`, `--texto` e `--destaque`.
- **Imagem não aparece?** Confira se o nome no `fotos.js` é exatamente igual ao do arquivo e se o arquivo foi enviado para a pasta `imagens/` no GitHub.
