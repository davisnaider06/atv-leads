import { LeadStage } from "../../enums/LeadStage";

export interface LeadState {
  canAdvanceTo(nextStage: LeadStage): boolean;
}