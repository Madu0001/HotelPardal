# 03 — Tecnologias Recomendadas

## Visão geral

Uma aplicação, duas "faces": site público/B2C (SEO, performance) e painel interno (tempo real, permissões).

| Camada | Recomendação | Por quê |
|---|---|---|
| Front-end | **Next.js (React) + TypeScript** | Páginas públicas com SSR/SEO e painel interno na mesma base |
| Estilo | **Tailwind CSS** + componentes (shadcn/ui) | Tokens de cor fáceis de ajustar para o vinho |
| Back-end | **NestJS (Node)** ou **Django** | Módulos separados (reservas, PMS, RH, estoque) e RBAC |
| Banco | **PostgreSQL** | Reservas exigem transações e consistência |
| Tempo real | **WebSockets** (Socket.IO) ou Server-Sent Events | Governança e grid de ocupação ao vivo |
| Cache/filas | **Redis** | Disponibilidade, e-mails, jobs |
| Autenticação | **Auth.js / Keycloak / Auth0**, JWT + refresh | Dois domínios de login e perfis (RBAC) |
| Pagamento | **Stripe, Mercado Pago ou Pagar.me** | PIX e cartão |
| Mapas | **Google Maps** ou **Mapbox/Leaflet** | Mapa interativo |
| Arquivos | **S3/Cloud Storage** | Holerites, atestados, fotos |
| Infra | **Docker + CI/CD (GitHub Actions)**, nuvem (AWS/GCP/Azure) | Deploy repetível |

## Integrações previstas

- **Channel manager / OTAs** (Booking, TripAdvisor) para avaliações e disponibilidade.
- **WhatsApp Business API** para atendimento e confirmações.
- **FNRH** (Ministério do Turismo) para o pré-check-in.
- **Nota fiscal / contabilidade** conforme o município.

## Segurança e LGPD

- Rotas `/admin` com autenticação separada, MFA para gerência e RH.
- RBAC: permissões por perfil (ver `01-user-flow.md`).
- Dados pessoais (FNRH, holerites) criptografados e com log de acesso.
- Consentimento e política de privacidade no cadastro.

## Do protótipo para produção

Este protótipo (HTML/CSS/JS) usa dados e login **simulados** (`assets/js/pages.js` e `app.js`). Caminho sugerido:

1. Migrar páginas para componentes Next.js, mantendo `tokens.css` como base do tema.
2. Criar API (NestJS) com endpoints: `/auth`, `/reservas`, `/quartos`, `/estoque`, `/os`.
3. Trocar o `localStorage` por sessão/JWT reais e proteger rotas no servidor.
4. Ligar o grid de ocupação via WebSocket.
