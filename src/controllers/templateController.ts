import { Request, Response } from "express";
import {
  templateCreateSchema,
  templateUpdateSchema,
} from "../models/template";
import {
  createTemplate,
  deleteTemplate,
  findTemplate,
  listTemplates,
  updateTemplate,
} from "../services/templateService";

export const getTemplates = (_req: Request, res: Response) => {
  res.json(listTemplates());
};

type TemplateParamRequest = Request<{ id: string }>;

export const getTemplateById = (req: TemplateParamRequest, res: Response) => {
  const template = findTemplate(req.params.id);
  if (!template) {
    return res.status(404).json({ message: "Template not found" });
  }
  res.json(template);
};

export const createTemplateHandler = (req: Request, res: Response) => {
  const parsed = templateCreateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json(parsed.error.flatten());
  }

  const template = createTemplate(parsed.data);
  res.status(201).json(template);
};

export const updateTemplateHandler = (
  req: TemplateParamRequest,
  res: Response
) => {
  const parsed = templateUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json(parsed.error.flatten());
  }

  try {
    const template = updateTemplate(req.params.id, parsed.data);
    if (!template) {
      return res.status(404).json({ message: "Template not found" });
    }
    res.json(template);
  } catch (error) {
    res.status(400).json({
      message: error instanceof Error ? error.message : "Unable to update template",
    });
  }
};

export const deleteTemplateHandler = (
  req: TemplateParamRequest,
  res: Response
) => {
  const deleted = deleteTemplate(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: "Template not found" });
  }
  res.status(204).send();
};
