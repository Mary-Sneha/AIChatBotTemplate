import crypto from "node:crypto";
import {
  Template,
  TemplateCreateInput,
  TemplateQuestion,
  TemplateUpdateInput,
} from "../models/template";
import { templates } from "../data/templates";

const now = () => new Date().toISOString();

export const listTemplates = () => templates;

export const findTemplate = (id: string) =>
  templates.find((template) => template.id === id);

const buildQuestion = (
  question: Omit<TemplateQuestion, "id" | "templateId" | "updatedAt">,
  template: Template
): TemplateQuestion => ({
  id: crypto.randomUUID(),
  templateId: template.id,
  updatedAt: now(),
  ...question,
});

export const createTemplate = (
  payload: TemplateCreateInput
): Template | undefined => {
  const newTemplate: Template = {
    id: crypto.randomUUID(),
    templateName: payload.templateName,
    modelPrompt: payload.modelPrompt,
    createdBy: payload.createdBy,
    createdAt: now(),
    updatedAt: now(),
    templateQuestions: [],
  };

  newTemplate.templateQuestions = payload.templateQuestions.map((question) =>
    buildQuestion(question, newTemplate)
  );

  templates.push(newTemplate);
  return newTemplate;
};

const mergeQuestions = (
  template: Template,
  incoming: TemplateUpdateInput["templateQuestions"]
) => {
  if (!incoming) return template.templateQuestions;

  const byId = new Map(template.templateQuestions.map((q) => [q.id, q]));

  return incoming.map((question) => {
    if (!question.id) {
      if (
        !question.template ||
        !question.intent ||
        !question.messageText ||
        !question.selectType
      ) {
        throw new Error(
          "New questions require template, intent, messageText, and selectType fields"
        );
      }

      return buildQuestion(
        {
          template: question.template,
          intent: question.intent,
          messageText: question.messageText,
          selectType: question.selectType,
          suggestions: question.suggestions ?? [],
        },
        template
      );
    }

    const questionId = question.id;
    const existing = questionId ? byId.get(questionId) : undefined;
    if (!existing) {
      throw new Error(`Question with id ${questionId} not found`);
    }

    return {
      ...existing,
      template: question.template ?? existing.template,
      intent: question.intent ?? existing.intent,
      messageText: question.messageText ?? existing.messageText,
      selectType: question.selectType ?? existing.selectType,
      suggestions: question.suggestions ?? existing.suggestions,
      id: existing.id,
      templateId: template.id,
      updatedAt: now(),
    };
  });
};

export const updateTemplate = (
  id: string,
  payload: TemplateUpdateInput
): Template | undefined => {
  const template = findTemplate(id);
  if (!template) {
    return undefined;
  }

  template.templateName = payload.templateName ?? template.templateName;
  template.modelPrompt = payload.modelPrompt ?? template.modelPrompt;
  template.updatedAt = now();

  if (payload.templateQuestions) {
    template.templateQuestions = mergeQuestions(template, payload.templateQuestions);
  }

  return template;
};

export const deleteTemplate = (id: string): boolean => {
  const index = templates.findIndex((template) => template.id === id);
  if (index === -1) return false;
  templates.splice(index, 1);
  return true;
};
