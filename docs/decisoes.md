# Decisões de Engenharia (ADR-style)

- E2EE: Signal Protocol para MVP 1:1.
- Persistência: DynamoDB para mensagens, S3 para mídia, Aurora para usuários/consentimentos.
- Transporte tempo real: WebSocket (HTTP/2+TLS1.3).
- IaC: Terraform com módulos por domínio.
