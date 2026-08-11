export type UserRole = 'ADMIN' | 'EXPORTER' | 'IMPORTER' | 'VERIFIER';
export type ShipmentStatus = 'DRAFT' | 'PROCESSING' | 'VERIFIED' | 'REJECTED';
export type DocumentType = 'INVOICE' | 'PACKING_LIST' | 'BILL_OF_LADING' | 'CERTIFICATE_OF_ORIGIN';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
}

export interface Shipment {
  id: string;
  shipmentCode: string;
  exporter: string;
  importer: string;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  documents: LogisticsDocument[];
  createdAt: string;
}

export interface LogisticsDocument {
  id: string;
  shipmentId: string;
  documentType: DocumentType;
  fileName: string;
  fileSize: number;
  mimeType: string;
  fileHash: string;
  hashAlgorithm: string;
  status: string;
  createdAt: string;
}

