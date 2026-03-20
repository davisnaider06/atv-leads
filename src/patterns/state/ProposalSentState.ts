import { LeadStage } from "../../enums/LeadStage";
import { LeadState } from "./LeadState";

export class ProposalSentState implements LeadState {
  canAdvanceTo(nextStage: LeadStage): boolean {
    return nextStage === LeadStage.WAITING_CUSTOMER_RESPONSE;
  }
}