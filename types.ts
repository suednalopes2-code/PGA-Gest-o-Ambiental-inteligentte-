
export enum Status {
  CONCLUIDO = 'Concluído',
  EM_PRAZO = 'Em Prazo',
  ATRASADO = 'Atrasado',
  PENDENTE = 'Pendente'
}

export interface Objective {
  id: string;
  name: string;
  target: string;
  observations: string;
}

export interface Program {
  id: string;
  name: string;
  leader: string;
  protocolDate: string;
  conditions: string;
  description: string;
  objectiveId: string;
}

export interface License {
  id: string;
  type: string;
  number: string;
  validityDate: string;
  issuer: string;
}

export interface Supplier {
  id: string;
  name: string;
  serviceType: string;
  issuer: string;
  licenseNumber: string;
  validity: string;
}

export interface Chainsaw {
  id: string;
  brandModel: string;
  serialNumber: string;
  invoiceNumber: string;
  lpuValidity: string;
}

export interface Deviation {
  id: string;
  openDate: string;
  description: string;
  deadline: string;
  status: Status;
  correctionDate?: string;
  actionPlan: string;
}

export interface WasteRecord {
  id: string;
  companyName: string;
  mtr: string;
  cadri: string;
  wasteType: string;
  volume: number;
  unit: string;
}

export interface EducationProgram {
  id: string;
  name: string;
  plannedCampaigns: string[];
  executedCampaigns: string[];
}
