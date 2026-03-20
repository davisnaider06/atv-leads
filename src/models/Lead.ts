import { v4 as uuidv4 } from "uuid";
import { LeadOrigin } from "../enums/LeadOrigin";
import { LeadStage } from "../enums/LeadStage";
import { LeadStatus } from "../enums/LeadStatus";
import { LeadObserver } from "../observers/LeadObserver";

export class Lead {
  public readonly id: string;
  public customerName: string;
  public phone: string;
  public origin: LeadOrigin;
  public vehicleInterest: string;
  public stage: LeadStage;
  public status: LeadStatus;

  private observers: LeadObserver[] = [];

  constructor(
    customerName: string,
    phone: string,
    origin: LeadOrigin,
    vehicleInterest: string
  ) {
    this.id = uuidv4();
    this.customerName = customerName;
    this.phone = phone;
    this.origin = origin;
    this.vehicleInterest = vehicleInterest;
    this.stage = LeadStage.CONTACT_INITIAL;
    this.status = LeadStatus.OPEN;
  }

  addObserver(observer: LeadObserver): void {
    this.observers.push(observer);
  }

  notify(event: string): void {
    for (const observer of this.observers) {
      observer.update(this, event);
    }
  }

  setStage(stage: LeadStage): void {
    this.stage = stage;
    this.notify("Estágio alterado");
  }

  setStatus(status: LeadStatus): void {
    this.status = status;
    this.notify("Status alterado");
  }
}