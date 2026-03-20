import { Request, Response, NextFunction } from "express";
import { LeadService } from "../services/LeadService";

const leadService = new LeadService();

export class LeadController {
  create(request: Request, response: Response, next: NextFunction): void {
    try {
      const lead = leadService.create(request.body);
      response.status(201).json(lead);
    } catch (error) {
      next(error);
    }
  }

  findAll(request: Request, response: Response, next: NextFunction): void {
    try {
      const leads = leadService.findAll();
      response.json(leads);
    } catch (error) {
      next(error);
    }
  }

  findById(request: Request, response: Response, next: NextFunction): void {
    try {
      const lead = leadService.findById(request.params.id);
      response.json(lead);
    } catch (error) {
      next(error);
    }
  }

  updateNegotiation(request: Request, response: Response, next: NextFunction): void {
    try {
      const lead = leadService.updateNegotiation(request.params.id, request.body);
      response.json(lead);
    } catch (error) {
      next(error);
    }
  }
}