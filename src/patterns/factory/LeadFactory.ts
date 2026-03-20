import { CreateLeadDto } from "../../dtos/CreateLeadDto";
import { LeadOrigin } from "../../enums/LeadOrigin";
import { AppError } from "../../errors/AppError";
import { Lead } from "../../models/Lead";

export class LeadFactory {
  static create(data: CreateLeadDto): Lead {
    const normalizedOrigin = this.parseOrigin(data.origin);

    return new Lead(
      data.customerName.trim(),
      data.phone.trim(),
      normalizedOrigin,
      data.vehicleInterest.trim()
    );
  }

  static parseOrigin(origin: string): LeadOrigin {
    const validOrigins = Object.values(LeadOrigin);

    const foundOrigin = validOrigins.find(function (item) {
      return item.toLowerCase() === origin.toLowerCase();
    });

    if (!foundOrigin) {
      throw new AppError("Origem inválida");
    }

    return foundOrigin;
  }
}