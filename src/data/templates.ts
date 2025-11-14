import { Template } from "../models/template";

export const templates: Template[] = [
  {
    id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    templateName: "Default GPT Template",
    modelPrompt: "You are a helpful assistant specialized in chatbots.",
    createdBy: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    createdAt: "2025-11-14T10:09:42.822Z",
    updatedAt: "2025-11-14T10:09:42.822Z",
    templateQuestions: [
      {
        id: "4fa85f64-5717-4562-b3fc-2c963f66afa6",
        templateId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        template: "Default GPT Template",
        intent: "General",
        messageText: "How can I help you today?",
        selectType: "single",
        suggestions: ["Support", "Sales", "Billing"],
        updatedAt: "2025-11-14T10:09:42.822Z",
      },
    ],
  },
];
