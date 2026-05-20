import { Router, type Request, type Response, type NextFunction } from "express";
import { ZodError } from "zod";
import { createInvestorSchema } from "../validation/investorSchema.js";
import {
  createInvestor,
  getInvestorById,
} from "../repositories/investorRepository.js";
import type { ApiErrorResponse, CreateInvestorResponse } from "../types/investor.js";

export const investorsRouter = Router();

investorsRouter.post("/", async (req: Request, res: Response) => {
  try {
    const parsed = createInvestorSchema.parse(req.body);
    const investor = await createInvestor(parsed);
    const response: CreateInvestorResponse = { investor };
    res.status(201).json(response);
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      const body: ApiErrorResponse = {
        error: "Validation failed",
        details: error.errors.map((issue) => issue.message),
      };
      res.status(400).json(body);
      return;
    }

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code: string }).code === "23505"
    ) {
      const body: ApiErrorResponse = {
        error: "An investor with this email already exists",
      };
      res.status(409).json(body);
      return;
    }

    console.error("POST /investors error:", error);
    const body: ApiErrorResponse = { error: "Internal server error" };
    res.status(500).json(body);
  }
});

investorsRouter.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id || !/^[0-9a-f-]{36}$/i.test(id)) {
      const body: ApiErrorResponse = { error: "Invalid investor ID" };
      res.status(400).json(body);
      return;
    }

    const investor = await getInvestorById(id);

    if (!investor) {
      const body: ApiErrorResponse = { error: "Investor not found" };
      res.status(404).json(body);
      return;
    }

    res.status(200).json({ investor });
  } catch (error: unknown) {
    console.error("GET /investors/:id error:", error);
    const body: ApiErrorResponse = { error: "Internal server error" };
    res.status(500).json(body);
  }
});

investorsRouter.use(
  (
    _err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
  ): void => {
    const body: ApiErrorResponse = { error: "Internal server error" };
    res.status(500).json(body);
  }
);
