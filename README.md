# Logistics AI Blockchain

He thong tu dong kiem tra va xac thuc chung tu logistics bang AI va Blockchain.

## Cau truc

- `frontend/`: React + TypeScript + Vite + Ant Design.
- `backend/`: Node.js + NestJS + TypeScript + Prisma + PostgreSQL.
- `ai-service/`: Python + FastAPI, san sang cho OCR va AI extraction.
- `blockchain/`: Solidity + Hardhat, smart contract luu hash chung tu.
- `TASKS.md`: mo ta task 0 den task 4 va cac task tiep theo.
- `PROJECT_OVERVIEW.md`: mo ta de tai, kien truc va tech stack.

## Chay nhanh bang local

1. Copy `.env.example` thanh `.env` va cap nhat gia tri neu can.
2. Chay database:

```bash
docker compose up -d postgres redis
```

3. Backend:

```bash
cd backend
pnpm install
pnpm exec prisma migrate dev --name init
pnpm run start:dev
```

4. Frontend:

```bash
cd frontend
pnpm install
pnpm run dev
```

5. AI service:

```bash
cd ai-service
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

6. Blockchain:

```bash
cd blockchain
pnpm install
pnpm run compile
pnpm test
```

Neu moi truong Windows bi loi certificate khi tai package/compiler, co the chay tam:

```powershell
pnpm.cmd install --config.strict-ssl=false
$env:NODE_TLS_REJECT_UNAUTHORIZED='0'
```

## API chinh da hoan thanh trong MVP task 0-4

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `POST /shipments`
- `GET /shipments`
- `GET /shipments/:id`
- `PUT /shipments/:id`
- `DELETE /shipments/:id`
- `POST /shipments/:id/documents`
- `GET /shipments/:id/documents`
- `GET /documents/:id`

Upload chung tu se tinh `SHA-256` bang Node.js `crypto` va luu `fileHash` + `hashAlgorithm` trong PostgreSQL.
