import { z } from "zod";

export const templateQuestionSchema = z.object({
  id: z.string().uuid(),
  templateId: z.string().uuid(),
  template: z.string().min(1),
  intent: z.string().min(1),
  messageText: z.string().min(1),
  selectType: z.string().min(1),
  suggestions: z.array(z.string().min(1)),
  updatedAt: z.string().datetime(),
});

export type TemplateQuestion = z.infer<typeof templateQuestionSchema>;

export const templateSchema = z.object({
  id: z.string().uuid(),
  templateName: z.string().min(1),
  modelPrompt: z.string().min(1),
  createdBy: z.string().uuid(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  templateQuestions: z.array(templateQuestionSchema),
});

export type Template = z.infer<typeof templateSchema>;

export const templateCreateSchema = templateSchema
  .omit({ id: true, createdAt: true, updatedAt: true, templateQuestions: true })
  .extend({
    templateQuestions: z
      .array(
        templateQuestionSchema.omit({
          id: true,
          templateId: true,
          updatedAt: true,
        })
      )
      .default([]),
  });

export type TemplateCreateInput = z.infer<typeof templateCreateSchema>;

export const templateUpdateSchema = templateSchema
  .omit({
    createdBy: true,
    createdAt: true,
    templateQuestions: true,
  })
  .partial()
  .extend({
    templateQuestions: z
      .array(
        templateQuestionSchema.partial().extend({
          id: z.string().uuid().optional(),
        })
      )
      .optional(),
  });

export type TemplateUpdateInput = z.infer<typeof templateUpdateSchema>;
