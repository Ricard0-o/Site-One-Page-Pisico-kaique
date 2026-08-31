# Site — Kaique Lima Psicólogo

Site institucional estático (HTML + CSS + JS puro — sem frameworks,
sem build, sem back-end). Pode ser publicado gratuitamente em
**Netlify** ou **GitHub Pages**.

## Estrutura de arquivos

```
kaique-lima-psico/
├── index.html
├── INSTRUCOES_IMAGENS.txt     ← leia antes de publicar
├── LEIA-ME.md                 ← este arquivo
└── assets/
    ├── css/style.css
    ├── js/script.js
    └── images/
        ├── favicon.svg              (já incluído)
        ├── kaique-foto-hero.jpg      (você adiciona)
        ├── kaique-foto-sobre.jpg     (você adiciona)
        └── kaique-og-image.jpg       (opcional, você adiciona)
```

## Antes de publicar

1. Abra `INSTRUCOES_IMAGENS.txt` e coloque as duas fotos do Kaique
   dentro de `assets/images/` com os nomes indicados.
2. Confira/atualize se quiser: número de WhatsApp, e-mail e
   usuário do Instagram — eles aparecem em `index.html` nestes três
   pontos (busque por eles com Ctrl+F):
   - `https://wa.me/5511982296753` (2 ocorrências)
   - `kaiquelimapsico@outlook.com` (2 ocorrências)
   - `instagram.com/kaiquelimapsico`

## Opção A — Publicar no Netlify (o mais simples)

1. Acesse https://app.netlify.com/drop
2. Arraste a **pasta inteira** `kaique-lima-psico` para a página.
3. Pronto — o Netlify gera um link público em segundos
   (algo como `nome-aleatorio.netlify.app`).
4. Para trocar o nome do link: `Site settings → Change site name`.
5. Para atualizar o site depois (ex: trocar uma foto), arraste a pasta
   de novo na mesma tela ou use `Site settings → Deploys`.

Não é necessário criar conta para o primeiro deploy, mas criar uma
conta gratuita permite editar o site depois pelo mesmo link.

## Opção B — Publicar no GitHub Pages (gratuito)

1. Crie um repositório novo no GitHub (pode ser público), por exemplo
   `kaique-lima-psico`.
2. Faça upload de todos os arquivos desta pasta para o repositório
   (pelo site do GitHub: `Add file → Upload files`, ou via `git`).
3. No repositório, vá em `Settings → Pages`.
4. Em "Build and deployment", escolha `Deploy from a branch`,
   selecione a branch `main` e a pasta `/root`, depois `Save`.
5. Em alguns minutos o site fica disponível em:
   `https://SEU-USUARIO.github.io/kaique-lima-psico/`

## Observações técnicas

- O site é 100% estático — não precisa de servidor, banco de dados
  nem `npm install`. Basta hospedar os arquivos como estão.
- As fontes (Fraunces e Sora) são carregadas do Google Fonts pela
  internet — funcionam automaticamente quando o site estiver online.
- Os botões de "Agendar consulta" e "Falar no WhatsApp" abrem uma
  conversa no WhatsApp com o número (11) 98229-6753. Para trocar o
  número, edite as duas ocorrências de `5511982296753` (DDI 55 + DDD
  11 + número) em `index.html`.
- A seção "Termômetro emocional" e o exercício de respiração guiada
  funcionam inteiramente no navegador (JavaScript), sem enviar nenhum
  dado a servidores externos.
