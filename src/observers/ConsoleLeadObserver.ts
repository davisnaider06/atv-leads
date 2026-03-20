import { Lead } from "../models/Lead";
import { LeadObserver } from "./LeadObserver";

export class ConsoleLeadObserver implements LeadObserver {
  update(lead: Lead, event: string): void {
    console.log(`[EVENTO] ${event} | Lead: ${lead.id} | Cliente: ${lead.customerName} | Estágio: ${lead.stage} | Status: ${lead.status}`);
  }
}