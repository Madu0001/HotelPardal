# 02 — Arquitetura de Informação e Layout

## Sitemap

```
/                         Portal (Login | Cadastro | Login Administrativo discreto)
├── /hospede
│   ├── login · cadastro
│   ├── inicio            Ofertas e pacotes
│   ├── reservas          Datas, disponibilidade, checkout
│   ├── acomodacoes       Standard · Luxo · Família
│   ├── infraestrutura    Lazer · alimentação · conectividade · estacionamento
│   ├── localizacao       Mapa · WhatsApp/Chat/e-mail · políticas
│   └── avaliacoes        Carrossel + pré-check-in (FNRH)
└── /admin
    ├── login
    ├── dashboard         PMS: grid · governança · check-in/out
    ├── comunicacao       Escala · mural · livro de ocorrências
    ├── rh                Holerites · POPs · LMS
    ├── financeiro        POS · estoque · relatórios
    └── manutencao        O.S. · preventiva
```

## Layout por área

| Elemento | Portal | Hóspede | Painel interno |
|---|---|---|---|
| Estrutura | Tela dividida: hero vinho + painel de ações | Cabeçalho fixo claro + conteúdo centralizado | Menu lateral vinho escuro + conteúdo |
| Densidade | Mínima | Baixa (respiro, cards grandes) | Média/alta (tabelas, grids) |
| Ação principal | Login e Cadastro (preenchidos/contorno) | "Reservar" sempre visível | Ações rápidas por módulo |
| Tom | Acolhedor | Conversão | Produtividade |

## Hierarquia do portal

1. **Login** — botão preenchido vinho (destaque).
2. **Cadastro** — botão com contorno vinho (mesmo peso visual, sem competir).
3. **Login Administrativo** — texto discreto no canto superior direito + link no rodapé do box.

## Paleta (editar em `assets/css/tokens.css`)

| Uso | Cor |
|---|---|
| Principal (vinho) | `#722f37` |
| Vinho escuro (menu, hover) | `#3a0d17` / `#5e1424` |
| Fundo | `#faf6f1` (creme) |
| Acento | `#b8935a` (dourado, avaliações) |
| Estados | verde `#2f7d5b`, âmbar `#c98a1b`, vermelho `#b3261e` |

Tipografia: **Playfair Display** (títulos, sofisticação) + **Inter** (texto e dados).

## Diretrizes anti-poluição

- No máximo 1 ação primária por tela.
- Cards com bastante espaço; textos curtos.
- Cores de estado só onde há significado (ocupação, estoque, O.S.).
- Painel interno: abas para dividir módulos em vez de tudo na mesma página.
