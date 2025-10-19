# Redline — Starter Monorepo

Este repositório contém a fundação do app **Redline** (mensageria E2EE) com três camadas:
- **mobile/**: app React Native (Expo) com esqueleto E2EE (placeholders).
- **backend/**: API/WebSocket de mensageria (Node/TypeScript) + serviços.
- **infra/**: Terraform/IaC (esqueleto) para AWS (dev/stg/prd).

> Pasta sugerida na sua máquina: `G:\Pessoal\Primelynk\Redline`

## Como começar (dev rápido)
```bash
# 1) Clonar o repo para G: e entrar
# git clone <seu-repo> G:\Pessoal\Primelynk\Redline
# cd G:\Pessoal\Primelynk\Redline

# 2) Mobile
cd mobile
npm i
npx expo start

# 3) Backend
cd ../backend
npm i
npm run dev
```

## Estrutura
- mobile/
  - App.tsx, app.json, tsconfig.json, package.json
- backend/
  - src/server.ts (HTTP + WebSocket), src/routes.ts
  - package.json, tsconfig.json, Dockerfile
- infra/
  - terraform/
    - envs/{dev,stg,prd}/
    - modules/{network,eks,dynamodb,s3,cognito}
- docs/
  - arquitetura.md, decisões.md
- .github/workflows/
  - ci.yml

## Observações
- O app usa **placeholders** para E2EE: o conteúdo real virá com a lib **libsignal**.
- O backend expõe rota `/health` e WS de eco em `/ws` para teste.
- O Terraform está como **stub** com variáveis e providers prontos.
