# Veltrix PVE+ — GitHub Pages

Este pacote contém a interface pública PWA. Publique o conteúdo desta pasta na raiz do repositório GitHub Pages.

## Publicação
1. Faça backup do conteúdo atual do repositório.
2. Extraia este pacote e envie **o conteúdo** para a raiz do repositório `Veltrix-Portal-`.
3. Em Settings → Pages, mantenha a branch/pasta que já publica o site.
4. Edite `config.js`: informe somente a URL HTTPS pública do backend e o convite oficial do Discord. Não coloque tokens, client secret, senha ou chave administrativa.

## Estado das integrações
A interface é uma prévia pública funcional e responsiva, com PWA, status explicitamente indisponível até haver fonte real e login preparado para o backend. As telas de carteira, evolução, roleta, passe, inventário, VIP e ranking ainda dependem dos adaptadores do backend para os motores existentes. Não use esta versão para cobrar, sortear, entregar itens ou administrar o servidor.

## PWA e cache
O Service Worker armazena apenas os arquivos estáticos públicos. Caminhos `/api/` e `/auth/` não são armazenados. Para atualizar a versão do cache, incremente `CACHE` em `sw.js` quando fizer mudanças estruturais.

## Observação de domínio
Para sessões confiáveis em navegadores móveis, prefira domínio próprio para o portal e API sob o mesmo domínio registrável (por exemplo `portal.seudominio` e `api.seudominio`). Navegadores podem bloquear cookies de terceiros quando o portal está em `github.io` e a API em outro domínio, mesmo com CORS habilitado.
