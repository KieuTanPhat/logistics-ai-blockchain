import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateShipmentDto } from './dto/create-shipment.dto';
import { UpdateShipmentDto } from './dto/update-shipment.dto';

@Injectable()
export class ShipmentsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateShipmentDto, createdById: string) {
    return this.prisma.shipment.create({
      data: {
        ...dto,
        createdById,
      },
      include: { documents: true },
    });
  }

  findAll() {
    return this.prisma.shipment.findMany({
      orderBy: { createdAt: 'desc' },
      include: { documents: true },
    });
  }

  findOne(id: string) {
    return this.prisma.shipment.findUniqueOrThrow({
      where: { id },
      include: { documents: true },
    });
  }

  update(id: string, dto: UpdateShipmentDto) {
    return this.prisma.shipment.update({
      where: { id },
      data: dto,
      include: { documents: true },
    });
  }

  async remove(id: string) {
    await this.prisma.shipment.delete({ where: { id } });
    return { deleted: true };
  }
}

