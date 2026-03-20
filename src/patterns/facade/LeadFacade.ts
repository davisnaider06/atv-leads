import { CreateLeadDto } from "../../dtos/CreateLeadDto";
import { UpdateLeadDto } from "../../dtos/UpdateLeadDto";
import { LeadStage } from "../../enums/LeadStage";
import { LeadStatus } from "../../enums/LeadStatus";
import { AppError } from "../../errors/AppError";
import { Lead } from "../../models/Lead";
import { ConsoleLeadObserver } from "../../observers/ConsoleLeadObserver";
import { LeadFactory } from "../factory/LeadFactory";
import { StateFactory } from "../state/StateFactory";

export class LeadFacade {
  createLead(data: CreateLeadDto): Lead {
    this.validateCreateData(data);

    const lead = LeadFactory.create(data);
    lead.addObserver(new ConsoleLeadObserver());

    return lead;
  }

  updateLeadNegotiation(lead: Lead, data: UpdateLeadDto): Lead {
    if (this.isLeadFinished(lead)) {
      throw new AppError("Lead finalizada não pode ser alterada");
    }

    const hasStage = !!data.stage;
    const hasStatus = !!data.status;

    if (!hasStage && !hasStatus) {
      throw new AppError("Informe ao menos um estágio ou status");
    }

    if (hasStage) {
      const parsedStage = this.parseStage(data.stage as string);
      this.validateStageTransition(lead, parsedStage);
      lead.setStage(parsedStage);

      if (lead.status === LeadStatus.OPEN) {
        lead.setStatus(LeadStatus.IN_NEGOTIATION);
      }
    }

    if (hasStatus) {
      const parsedStatus = this.parseStatus(data.status as string);

      if (lead.status !== parsedStatus) {
        this.validateStatusTransition(lead, parsedStatus);
        lead.setStatus(parsedStatus);
      }
    }

    return lead;
  }

  private validateCreateData(data: CreateLeadDto): void {
    if (!data.customerName || !data.customerName.trim()) {
      throw new AppError("Nome do cliente é obrigatório");
    }

    if (!data.phone || !data.phone.trim()) {
      throw new AppError("Telefone é obrigatório");
    }

    if (!data.origin || !data.origin.trim()) {
      throw new AppError("Origem é obrigatória");
    }

    if (!data.vehicleInterest || !data.vehicleInterest.trim()) {
      throw new AppError("Veículo de interesse é obrigatório");
    }
  }

  private isLeadFinished(lead: Lead): boolean {
    return (
      lead.status === LeadStatus.FINISHED_WITH_SALE ||
      lead.status === LeadStatus.FINISHED_WITHOUT_SALE
    );
  }

  private validateStageTransition(lead: Lead, nextStage: LeadStage): void {
    if (lead.stage === nextStage) {
      throw new AppError("O novo estágio não pode ser igual ao estágio atual");
    }

    const currentState = StateFactory.create(lead.stage);

    if (!currentState.canAdvanceTo(nextStage)) {
      throw new AppError(`Não é permitido avançar de "${lead.stage}" para "${nextStage}"`);
    }
  }

  private validateStatusTransition(lead: Lead, nextStatus: LeadStatus): void {
    if (lead.status === nextStatus) {
      throw new AppError("O novo status não pode ser igual ao status atual");
    }

    if (nextStatus === LeadStatus.OPEN) {
      throw new AppError("Não é permitido retornar o status para Aberto");
    }

    if (nextStatus === LeadStatus.IN_NEGOTIATION) {
      if (lead.status === LeadStatus.OPEN) {
        return;
      }

      throw new AppError("A lead já está em negociação ou foi finalizada");
    }

    if (nextStatus === LeadStatus.FINISHED_WITH_SALE) {
      if (lead.stage !== LeadStage.WAITING_PAYMENT) {
        throw new AppError("Só é permitido finalizar com venda quando a lead estiver em Aguardando pagamento");
      }

      if (
        lead.status !== LeadStatus.OPEN &&
        lead.status !== LeadStatus.IN_NEGOTIATION
      ) {
        throw new AppError("Status atual inválido para finalizar com venda");
      }

      return;
    }

    if (nextStatus === LeadStatus.FINISHED_WITHOUT_SALE) {
      if (
        lead.status !== LeadStatus.OPEN &&
        lead.status !== LeadStatus.IN_NEGOTIATION
      ) {
        throw new AppError("Status atual inválido para finalizar sem venda");
      }

      return;
    }

    throw new AppError("Status inválido");
  }

  private parseStage(stage: string): LeadStage {
    const validStages = Object.values(LeadStage);

    const foundStage = validStages.find(function (item) {
      return item.toLowerCase() === stage.toLowerCase();
    });

    if (!foundStage) {
      throw new AppError("Estágio inválido");
    }

    return foundStage;
  }

  private parseStatus(status: string): LeadStatus {
    const validStatus = Object.values(LeadStatus);

    const foundStatus = validStatus.find(function (item) {
      return item.toLowerCase() === status.toLowerCase();
    });

    if (!foundStatus) {
      throw new AppError("Status inválido");
    }

    return foundStatus;
  }
}