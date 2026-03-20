import { Lead } from "../models/Lead";

export interface LeadObserver {
  update(lead: Lead, event: string): void;
}