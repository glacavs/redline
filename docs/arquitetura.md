# Arquitetura — Redline (MVP)

- Cliente: React Native/Expo + libsignal (E2EE 1:1).
- Borda: API Gateway (WebSocket/REST) ou AppSync (GraphQL).
- Backend: EKS com serviços (Auth, Directory, Messaging, Media, Anti-Abuse).
- Armazenamento: DynamoDB (mensagens), S3 (mídia), Redis (presença).
- Identidade: Cognito + OAuth2; Number Verification via Open Gateway.
- Observabilidade: CloudWatch + OTel + Grafana.
