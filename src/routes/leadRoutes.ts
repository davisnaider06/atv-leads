import { Router } from "express";
import { LeadController } from "../controllers/LeadController";

const leadRoutes = Router();
const leadController = new LeadController();

leadRoutes.post("/api/leads", leadController.create.bind(leadController));
leadRoutes.get("/api/leads", leadController.findAll.bind(leadController));
leadRoutes.get("/api/leads/:id", leadController.findById.bind(leadController));
leadRoutes.put("/api/leads/:id/evoluir", leadController.updateNegotiation.bind(leadController));

export { leadRoutes };