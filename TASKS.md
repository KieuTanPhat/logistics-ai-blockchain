# Roadmap task can thuc hien

## Task 0 - Khoi tao project

Muc tieu: tao monorepo gom `frontend`, `backend`, `ai-service`, `blockchain`, database va tai lieu.

Ket qua da co:

- Frontend React + TypeScript + Vite + Ant Design.
- Backend NestJS + TypeScript + Prisma.
- AI service FastAPI co endpoint health va OCR placeholder.
- Blockchain Hardhat + Solidity contract `DocumentRegistry`.
- Docker Compose cho PostgreSQL va Redis.
- File `.env.example`, `README.md`, `PROJECT_OVERVIEW.md`.

Done khi:

- Backend co the build/chay.
- Frontend co the build/chay.
- AI service tra ve health check.
- Blockchain compile duoc smart contract.
- Database PostgreSQL san sang ket noi qua Prisma.

## Task 1 - Authentication

Muc tieu: nguoi dung dang ky, dang nhap va truy cap API bao ve bang JWT.

API:

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`

Database:

- `User.id`
- `User.email`
- `User.passwordHash`
- `User.fullName`
- `User.role`
- `User.createdAt`

Role:

- `ADMIN`
- `EXPORTER`
- `IMPORTER`
- `VERIFIER`

Done khi:

- Register tao user moi.
- Login tra ve access token.
- Token truy cap duoc `GET /auth/me`.

## Task 2 - Shipment Management

Muc tieu: quan ly lo hang truoc khi upload chung tu.

API:

- `POST /shipments`
- `GET /shipments`
- `GET /shipments/:id`
- `PUT /shipments/:id`
- `DELETE /shipments/:id`

Database:

- `Shipment.id`
- `Shipment.shipmentCode`
- `Shipment.exporter`
- `Shipment.importer`
- `Shipment.origin`
- `Shipment.destination`
- `Shipment.status`
- `Shipment.createdAt`

Done khi:

- Tao shipment moi.
- Xem danh sach shipment.
- Xem chi tiet, cap nhat va xoa shipment.

## Task 3 - Upload chung tu

Muc tieu: upload va luu metadata chung tu theo shipment.

Document types:

- `INVOICE`
- `PACKING_LIST`
- `BILL_OF_LADING`
- `CERTIFICATE_OF_ORIGIN`

API:

- `POST /shipments/:id/documents`
- `GET /shipments/:id/documents`
- `GET /documents/:id`

Database:

- `Document.id`
- `Document.shipmentId`
- `Document.documentType`
- `Document.fileName`
- `Document.filePath`
- `Document.fileSize`
- `Document.mimeType`
- `Document.status`
- `Document.createdAt`

Done khi:

- Upload duoc file PDF/image.
- File duoc luu trong backend storage.
- Metadata document duoc luu vao database.

## Task 4 - SHA-256 hash chung tu

Muc tieu: tinh hash cua file ngay khi upload de lam nen tang cho blockchain.

Flow:

1. User upload chung tu.
2. Backend doc buffer file.
3. Node.js `crypto` tinh SHA-256.
4. Backend luu `fileHash` va `hashAlgorithm = SHA256`.
5. Khi file thay doi, hash moi se khac hash cu.

Done khi:

- Moi document co `fileHash`.
- Upload hai file noi dung khac nhau tao hash khac nhau.
- Hash san sang de ghi len blockchain trong task sau.

## Cac task tiep theo

- Task 5: OCR bang FastAPI, PyMuPDF/Tesseract.
- Task 6: AI extraction tra ve structured JSON va validate bang Pydantic.
- Task 7: Document classification.
- Task 8: Cross-document verification.
- Task 9: Rule engine cho quantity, weight, amount, container number.
- Task 10: AI semantic comparison.
- Task 11: Verification result.
- Task 12: Risk scoring.
- Task 13: Smart contract register hash.
- Task 14: Backend ket noi blockchain bang ethers.js.
- Task 15: Verify hash tren blockchain.
- Task 16: Audit log.
- Task 17: Frontend dashboard day du.
- Task 18: Background processing bang BullMQ + Redis.
- Task 19: Security hardening.
- Task 20: Testing.
- Task 21: Docker va deploy.

