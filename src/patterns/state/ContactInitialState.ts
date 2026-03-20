import { LeadStage } from "../../enums/LeadStage";
import { LeadState } from "./LeadState";

export class ContactInitialState implements LeadState {
  canAdvanceTo(nextStage: LeadStage): boolean {
    return nextStage === LeadStage.PROPOSAL_SENT;
  }
}