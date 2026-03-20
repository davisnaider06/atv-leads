import { LeadStage } from "../../enums/LeadStage";
import { LeadState } from "./LeadState";

export class WaitingPaymentState implements LeadState {
  canAdvanceTo(nextStage: LeadStage): boolean {
    return false;
  }
}