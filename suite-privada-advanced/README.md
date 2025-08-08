# Suite Privada — Advanced (Monorepo)

## Stack
- **Web**: Next.js 14 (App Router, PWA, Tailwind)
- **API**: NestJS + TypeORM + PostgreSQL, Redis (queues), Swagger, JWT + refresh
- **Worker**: BullMQ (Redis), Sharp (thumb/watermark), pHash básico
- **Infra (dev)**: Docker Compose com Postgres, Redis, MinIO (S3), Mailhog (SMTP), Jaeger (Tracing)

## Recursos
- Autenticação (registro, login, refresh, /me), perfis, KYC (stub com verificação manual)
- Upload com URL pré-assinada (S3/MinIO) + processamento em fila (thumb, watermark, fingerprint)
- Chat em tempo real (WebSocket) + histórico
- Reservas com **escrow ledger** (simulado) e liberação
- Moderação (denúncias) + fila de revisão
- LGPD: exportação e exclusão de conta
- Swagger: `/docs`

## Como rodar (dev)
```bash
cp .env.example .env
docker compose up --build -d
# aguarde ~2-4 minutos para instalar deps e subir
# API: http://localhost:3001  | Docs: http://localhost:3001/docs
# Web: http://localhost:3000
# Mail: http://localhost:8025  | MinIO: http://localhost:9001  | Jaeger: http://localhost:16686
```
Crie o admin:
```bash
docker compose exec api npm run cli:create-admin -- admin@example.com Admin123!
```

## Fluxos
- **Cadastro/Login** (Web) → tokens salvos em cookies httpOnly
- **Upload** (Web `/upload`) → API gera URL → browser envia direto ao S3/MinIO → API notifica → Worker processa
- **Chat** (Web `/chat`) → WS → mensagens gravadas
- **Reserva** (Web `/bookings`) → ledger com status `held` → liberação no término
- **KYC** (Web `/settings/kyc`) → envio de docs → admin revisa em `/admin`
- **LGPD** (Web `/settings`) → exportar JSON e excluir conta

## Produção (resumo)
- PostgreSQL gerenciado + Redis gerenciado + S3 real
- Variáveis fortes em `.env`
- Proxy com TLS (Nginx/Cloud)
- Observabilidade: coletor OTEL enviando para seu APM

