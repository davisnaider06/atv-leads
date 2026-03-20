import express, { NextFunction, Request, Response } from "express";
import path from "path";
import { AppError } from "./errors/AppError";
import { leadRoutes } from "./routes/leadRoutes";

const app = express();

app.use(express.json());
app.use(express.static(path.resolve(process.cwd(), "public")));
app.use(leadRoutes);

app.get("/", function (request: Request, response: Response) {
  response.sendFile(path.resolve(process.cwd(), "public", "index.html"));
});

app.use(function (
  error: Error,
  request: Request,
  response: Response,
  next: NextFunction
) {
  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      error: error.message
    });
  }

  console.error(error);

  return response.status(500).json({
    error: "Erro interno do servidor"
  });
});

export { app };