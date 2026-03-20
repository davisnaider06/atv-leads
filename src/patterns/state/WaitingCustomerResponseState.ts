import { LeadStage } from "../../enums/LeadStage";
import { LeadState } from "./LeadState";

export class WaitingCustomerResponseState implements LeadState {
  canAdvanceTo(nextStage: LeadStage): boolean {
    return nextStage === LeadStage.WAITING_PAYMENT;
  }
}