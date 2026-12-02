# 01 — Fluxo de Usuário (User Flow)

## Hóspede (B2C)

```mermaid
flowchart TD
  A[Portal de entrada] --> B{Já tem conta?}
  B -- Sim --> C[Login]
  B -- Não --> D[Cadastro]
  C --> E[Início: ofertas e pacotes]
  D --> F[Motor de reservas]
  E --> F
  F --> G[Escolher datas e categoria]
  G --> H[Ver disponibilidade em tempo real]
  H --> I[Checkout / pagamento]
  I --> J[Confirmação por e-mail e WhatsApp]
  J --> K[Pré-check-in digital - FNRH]
  E --> L[Acomodações / Infraestrutura / Localização / Avaliações]
  L --> F
```

**Princípios:** novo hóspede cai direto no motor de reservas (menos atrito); quem já tem conta vê ofertas primeiro; pré-check-in é lembrado após a confirmação.

## Funcionário (B2B)

```mermaid
flowchart TD
  A[Portal de entrada] --> B[Login Administrativo - link discreto]
  B --> C[Autenticação + perfil/papel]
  C --> D[Dashboard PMS]
  D --> E[Ocupação / Governança / Check-in e out]
  D --> F[Comunicação interna]
  D --> G[RH e Treinamentos]
  D --> H[Financeiro e Estoque]
  D --> I[Manutenção]
```

**Princípio:** o menu mostra apenas o que o perfil pode usar (recepção, governança, manutenção, RH, gerência).

## Regras de acesso

| Perfil | Acessa |
|---|---|
| Hóspede | Área B2C somente |
| Recepção | PMS, Comunicação, POS |
| Governança | Governança, Comunicação |
| Manutenção | O.S., Comunicação |
| RH | RH, Comunicação |
| Gerência | Tudo + relatórios |
