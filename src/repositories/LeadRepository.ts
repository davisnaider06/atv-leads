import { Lead } from "../models/Lead";

export class LeadRepository {
  private leads: Lead[] = [];

  create(lead: Lead): Lead {
    this.leads.push(lead);
    return lead;
  }

  findAll(): Lead[] {
    return this.leads;
  }

  findById(id: string): Lead | undefined {
    return this.leads.find(function (lead) {
      return lead.id === id;
    });
  }

  update(updatedLead: Lead): Lead {
    const index = this.leads.findIndex(function (lead) {
      return lead.id === updatedLead.id;
    });

    this.leads[index] = updatedLead;
    return updatedLead;
  }
}