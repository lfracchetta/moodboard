# Moodboard: guia passo a passo

## O que tem nesta pasta

| Arquivo | Para que serve | Precisa editar? |
|---|---|---|
| `fotos.js` | Título, subtítulo e lista de imagens | **Sim, só este** |
| `imagens/` | Onde você coloca os seus arquivos de imagem | Sim (coloque as fotos aqui) |
| `index.html`, `style.css`, `script.js` | Estrutura, visual e animações | Não |

Recursos: grade em mosaico (masonry), animação ao rolar, zoom ao passar o mouse, filtros por categoria, botão de embaralhar, 3 tamanhos de grade, tema claro/escuro, visualização ampliada (com setas do teclado e deslizar no celular).

---

## 1. Colocar as suas imagens

1. Copie as suas fotos para a pasta `imagens/`.
   - Use nomes simples, sem espaços nem acentos: `praia-01.jpg`, `textura-linho.jpg`.
   - Formatos: `.jpg`, `.png`, `.webp`, `.gif`.
   - Dica: reduza cada imagem para cerca de 1600 px no lado maior (por exemplo no site squoosh.app). O site fica bem mais rápido.
2. Abra o `fotos.js` e troque a lista de exemplo pelas suas imagens:

```js
imagens: [
  { src: "imagens/praia-01.jpg",      titulo: "Fim de tarde", tags: ["natureza"] },
  { src: "imagens/textura-linho.jpg", titulo: "Linho cru",    tags: ["texturas", "cores"] },
],
```

- Cada linha termina com vírgula.
- `tags` cria os botões de filtro automaticamente. Se não quiser filtros, apague o `tags` de todas as linhas.
- O nome no `src` precisa ser **idêntico** ao do arquivo, inclusive maiúsculas e minúsculas (`Foto.JPG` ≠ `foto.jpg`).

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
