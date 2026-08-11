from fastapi import FastAPI, File, UploadFile
from pydantic import BaseModel

app = FastAPI(title="Logistics AI Service", version="0.1.0")


class HealthResponse(BaseModel):
    status: str
    service: str


class OcrResponse(BaseModel):
    file_name: str
    content_type: str | None
    text: str


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(status="ok", service="ai-service")


@app.post("/ocr", response_model=OcrResponse)
async def ocr(file: UploadFile = File(...)) -> OcrResponse:
    # Placeholder for task 5. Real OCR pipeline will use PyMuPDF/Tesseract/OpenAI.
    content = await file.read()
    preview = f"Received {len(content)} bytes. OCR pipeline will be implemented in task 5."
    return OcrResponse(file_name=file.filename, content_type=file.content_type, text=preview)

