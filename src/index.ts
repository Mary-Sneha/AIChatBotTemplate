import express from "express";
import templateRoutes from "./routes/templateRoutes";

const app = express();
const PORT = process.env.PORT ?? 4000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Template service is running",
    endpoints: ["/templates"],
  });
});

app.use("/templates", templateRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.path} not found` });
});

app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
);

app.listen(PORT, () => {
  console.log(`Template service listening on port ${PORT}`);
});

export default app;
