# Veltrix PVE+ — pacote web corrigido

Este pacote contém a interface pública estática do portal.

## Publicação
1. Extraia o ZIP.
2. Envie TODO o conteúdo desta pasta para a raiz do repositório `Veltrix-Portal-` (branch `main`).
3. Em Settings → Pages, publique `main` / `(root)`.
4. Aguarde o GitHub Pages concluir a implantação.
5. No Chrome do celular, abra o site, atualize a página e use o menu ⋮ → Instalar app ou Adicionar à tela inicial.

## O que está funcional neste pacote
- Layout responsivo para celular e desktop.
- Menu e navegação por seções.
- Mascote com arquivo local no próprio pacote.
- Manifest e service worker atualizados para instalação/cache do shell público.
- Interface não inventa estado do servidor, jogadores ou dados de conta.

## O que depende da infraestrutura privada
O login Discord exige OAuth2 configurado no backend HTTPS. Status do servidor, vínculo, carteira, evolução, roleta, passe, ranking, inventário e VIP exigem adaptadores conectados aos motores e bancos reais no host. O `config.js` permanece sem URL e sem convite inventado. Não publique tokens, `.env`, bancos ou o pacote backend no repositório público.

Arquivo de configuração pública: `config.js` (somente URLs públicas; nunca segredos).
