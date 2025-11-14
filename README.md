# Template Service

Service scaffold for managing AI chat model templates and their associated starter questions. It keeps the structure supplied in the prompt (`template`, `templateQuestions`, etc.) and exposes a small REST API to create, read, update, and delete template definitions.

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Run in watch mode**
   ```bash
   npm run dev
   ```
3. **Build for production**
   ```bash
   npm run build
   npm start
   ```

By default the server listens on port `4000`. Override with `PORT=5000 npm run dev`.

## Available Endpoints

- `GET /` – Health check plus quick link to `/templates`.
- `GET /templates` – List all templates.
- `GET /templates/:id` – Fetch a single template.
- `POST /templates` – Create a template.
- `PUT /templates/:id` – Update a template, including questions (upsert by `id`).
- `DELETE /templates/:id` – Remove a template.

### Sample Payload

```jsonc
{
  "templateName": "Support Bot",
  "modelPrompt": "You are a support assistant.",
  "createdBy": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "templateQuestions": [
    {
      "template": "Support Bot",
      "intent": "Greeting",
      "messageText": "How can I support you today?",
      "selectType": "single",
      "suggestions": ["Orders", "Payments", "Technical"]
    }
  ]
}
```

Responses conform to the structure shared in the request, e.g.

```jsonc
{
  "id": "generated-id",
  "templateName": "Support Bot",
  "modelPrompt": "You are a support assistant.",
  "createdBy": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "createdAt": "2025-11-14T10:09:42.822Z",
  "updatedAt": "2025-11-14T10:09:42.822Z",
  "templateQuestions": [
    {
      "id": "generated-question-id",
      "templateId": "generated-id",
      "template": "Support Bot",
      "intent": "Greeting",
      "messageText": "How can I support you today?",
      "selectType": "single",
      "suggestions": ["Orders", "Payments", "Technical"],
      "updatedAt": "2025-11-14T10:09:42.822Z"
    }
  ]
}
```

## Project Structure

- `src/models` – Zod schemas and TypeScript types for templates/questions.
- `src/data` – In-memory data store with seed template.
- `src/services` – Business logic for CRUD operations.
- `src/controllers` – Express handlers with validation.
- `src/routes` – Route definitions.
- `src/index.ts` – Express bootstrap and middleware setup.

Extend this foundation with persistent storage (SQL/NoSQL), authentication, or templating logic as needed.