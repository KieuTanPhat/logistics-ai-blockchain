import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ShipmentStatus } from '@prisma/client';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class CreateShipmentDto {
  @ApiProperty({ example: 'SH-2026-001' })
  @IsString()
  shipmentCode: string;

  @ApiProperty({ example: 'ABC Vietnam' })
  @IsString()
  exporter: string;

  @ApiProperty({ example: 'XYZ Singapore' })
  @IsString()
  importer: string;

  @ApiProperty({ example: 'Vietnam' })
  @IsString()
  origin: string;

  @ApiProperty({ example: 'Singapore' })
  @IsString()
  destination: string;

  @ApiPropertyOptional({ enum: ShipmentStatus, example: ShipmentStatus.PROCESSING })
  @IsOptional()
  @IsEnum(ShipmentStatus)
  status?: ShipmentStatus;
}

