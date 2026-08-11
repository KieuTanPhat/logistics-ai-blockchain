# Mo ta de tai va tech stack

## Ten de tai

He thong tu dong kiem tra va xac thuc chung tu Logistics bang AI va Blockchain.

## Van de can giai quyet

Trong logistics, mot lo hang thuong co nhieu chung tu nhu invoice, packing list, bill of lading va certificate of origin. Viec kiem tra thu cong de phat hien sai khac ve so luong, trong luong, thong tin nguoi ban, nguoi mua, container hoac gia tri don hang ton thoi gian va de sai sot.

He thong nay ho tro:

- Luu tru ho so shipment va chung tu lien quan.
- Trich xuat thong tin tu file chung tu bang OCR/AI.
- Doi chieu du lieu giua nhieu chung tu.
- Tinh diem rui ro khi co sai khac.
- Tao SHA-256 hash de phat hien file bi sua doi.
- Ghi hash len blockchain de tang tinh minh bach va kha nang xac thuc.

## Pham vi task 0-4

Phien ban hien tai tap trung vao nen tang MVP:

- Khoi tao monorepo frontend/backend/ai-service/blockchain.
- Authentication bang JWT.
- Quan ly shipment.
- Upload chung tu.
- Tinh va luu SHA-256 hash cua chung tu.

## Kien truc tong quan

```text
User
  |
  v
React Frontend
  |
  v
NestJS Backend
  |----------> PostgreSQL
  |----------> FastAPI AI Service
  |----------> Ethereum/EVM Blockchain
  |
  v
File Storage
```

## Tech stack

### Frontend

- TypeScript
- React
- Vite
- Ant Design
- TanStack Query
- Zustand
- Axios
- Recharts

### Backend

- TypeScript
- Node.js
- NestJS
- Prisma ORM
- PostgreSQL
- JWT
- Passport
- class-validator
- Swagger/OpenAPI
- Pino
- ethers.js

### AI Service

- Python
- FastAPI
- PyMuPDF
- Tesseract OCR
- OpenCV
- Pillow
- OpenAI API
- Pydantic
- RapidFuzz

### Blockchain

- Solidity
- Ethereum/EVM
- Hardhat
- Anvil
- ethers.js

### Infrastructure

- Docker
- Docker Compose
- PostgreSQL
- Redis
- BullMQ
- Cloudflare R2/S3
- GitHub Actions

## Ly do chon TypeScript + NestJS

De tai co nhieu entity va workflow nghiep vu: User, Shipment, Document, VerificationResult, BlockchainRecord va AuditLog. TypeScript giup dinh nghia kieu du lieu ro rang, giam loi runtime va phu hop voi ethers.js trong he sinh thai Ethereum. NestJS giup tach module backend theo nghiep vu: Auth, Shipment, Document, AI, Verification va Blockchain.

## Gia tri cua Blockchain trong de tai

Blockchain khong luu file chung tu truc tiep. He thong chi luu hash cua file:

```text
Document file -> SHA-256 -> Hash -> Smart Contract
```

Khi can xac minh, he thong tinh lai hash cua file hien tai va so sanh voi hash da ghi tren blockchain. Neu hash khac nhau, file da bi thay doi.

