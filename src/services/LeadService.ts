import { CreateLeadDto } from "../dtos/CreateLeadDto";
import { UpdateLeadDto } from "../dtos/UpdateLeadDto";
import { AppError } from "../errors/AppError";
import { Lead } from "../models/Lead";
import { LeadFacade } from "../patterns/facade/LeadFacade";
import { LeadRepository } from "../repositories/LeadRepository";

export class LeadService {
  private repository: LeadRepository;
  private facade: LeadFacade;

  constructor() {
    this.repository = new LeadRepository();
    this.facade = new LeadFacade();
  }

  create(data: CreateLeadDto): Lead {
    const lead = this.facade.createLead(data);
    return this.repository.create(lead);
  }

  findAll(): Lead[] {
    return this.repository.findAll();
  }

  findById(id: string): Lead {
    const lead = this.repository.findById(id);

    if (!lead) {
      throw new AppError("Lead não encontrada", 404);
    }

    return lead;
  }

  updateNegotiation(id: string, data: UpdateLeadDto): Lead {
    const lead = this.findById(id);
    const updatedLead = this.facade.updateLeadNegotiation(lead, data);
    return this.repository.update(updatedLead);
  }
}