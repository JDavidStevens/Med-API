import express, { Express, Request, Response, NextFunction } from "express";
import patientRouter from "./routes/patientRouter";

const app: Express = express();

app.use(express.json());
app.use("/patients", patientRouter);

app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(error);
  if (error.message === "not found") {
    res.status(404).json({ error: "No patient found with the provided ID." });
  } else {
    res.status(500).json({
      error: "An internal server error occurred.",
    });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
