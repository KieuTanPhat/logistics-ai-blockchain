import { BadRequestException, Injectable } from '@nestjs/common';
import { DocumentType } from '@prisma/client';
import { createHash } from 'crypto';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DocumentsService {
  private readonly storageRoot = join(process.cwd(), 'storage', 'documents');

  constructor(private readonly prisma: PrismaService) {}

  async upload(shipmentId: string, file: Express.Multer.File, documentType: DocumentType) {
    if (!Object.values(DocumentType).includes(documentType)) {
      throw new BadRequestException('Invalid documentType');
    }

    await this.prisma.shipment.findUniqueOrThrow({ where: { id: shipmentId } });

    const fileHash = createHash('sha256').update(file.buffer).digest('hex');
    const shipmentDir = join(this.storageRoot, shipmentId);
    const storedFileName = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const filePath = join(shipmentDir, storedFileName);

    await mkdir(shipmentDir, { recursive: true });
    await writeFile(filePath, file.buffer);

    return this.prisma.document.create({
      data: {
        shipmentId,
        documentType,
        fileName: file.originalname,
        filePath,
        fileSize: file.size,
        mimeType: file.mimetype,
        fileHash,
        hashAlgorithm: 'SHA256',
        status: 'HASHED',
      },
    });
  }

  findByShipment(shipmentId: string) {
    return this.prisma.document.findMany({
      where: { shipmentId },
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string) {
    return this.prisma.document.findUniqueOrThrow({
      where: { id },
      include: { shipment: true },
    });
  }
}

