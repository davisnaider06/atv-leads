import { LeadStage } from "../../enums/LeadStage";
import { LeadState } from "./LeadState";
import { ContactInitialState } from "./ContactInitialState";
import { ProposalSentState } from "./ProposalSentState";
import { WaitingCustomerResponseState } from "./WaitingCustomerResponseState";
import { WaitingPaymentState } from "./WaitingPaymentState";

export class StateFactory {
  static create(stage: LeadStage): LeadState {
    if (stage === LeadStage.CONTACT_INITIAL) {
      return new ContactInitialState();
    }

    if (stage === LeadStage.PROPOSAL_SENT) {
      return new ProposalSentState();
    }

    if (stage === LeadStage.WAITING_CUSTOMER_RESPONSE) {
      return new WaitingCustomerResponseState();
    }

    return new WaitingPaymentState();
  }
}