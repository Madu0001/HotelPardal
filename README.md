# Hotel Marsala — Protótipo do sistema híbrido (Hóspedes + Funcionários)

Protótipo navegável em **HTML, CSS e JavaScript puros** — não precisa instalar nada.

## Como abrir no VS Code

1. Extraia o `.zip` e abra a pasta `hotel-sistema` no VS Code (`Arquivo > Abrir Pasta`).
2. Instale a extensão **Live Server** (Ritwick Dey).
3. Clique com o botão direito em `index.html` > **Open with Live Server**.

> Também funciona dando duplo clique em `index.html`, mas o Live Server recarrega ao salvar.

## Como testar

- **Hóspede:** `Login` ou `Cadastro` no portal. Qualquer e-mail/senha funciona (simulação).
- **Funcionário:** link discreto **Login Administrativo**. Qualquer usuário/senha funciona (simulação).

## Estrutura

```
hotel-sistema/
├── index.html              Portal de entrada (Login · Cadastro · Login Administrativo)
├── hospede/                Área B2C (reservas, acomodações, infraestrutura, localização, avaliações)
├── admin/                  Painel interno (PMS, comunicação, RH, financeiro, manutenção)
├── assets/
│   ├── css/tokens.css      Cores e fontes (mude a identidade visual aqui)
│   ├── css/base.css        Componentes comuns e portal
│   ├── css/guest.css       Estilo da área do hóspede
│   ├── css/admin.css       Estilo do painel interno
│   ├── js/app.js           Sessão simulada, proteção de rotas, cabeçalho/menu
│   └── js/pages.js         Lógica e dados de exemplo de cada página
└── docs/                   User flow, arquitetura de informação, tecnologias
```

## Onde modificar

| Quero... | Edite |
|---|---|
| Mudar a cor do vinho | `assets/css/tokens.css` (`--wine-600` etc.) |
| Mudar nome do hotel | `HOTEL` em `assets/js/app.js` e `index.html` |
| Adicionar item de menu | `NAV` em `assets/js/app.js` + criar a página |
| Trocar dados de quartos/estoque | `assets/js/pages.js` |
| Inserir mapa real | `hospede/localizacao.html` (`.map-box`) |

## Importante

- Login, pagamento, disponibilidade e estoque são **simulados**. Não há backend nem segurança real.
- Para produção, veja `docs/03-tecnologias.md`.
- As fontes vêm do Google Fonts (precisa de internet; sem ela, usa fontes do sistema).
