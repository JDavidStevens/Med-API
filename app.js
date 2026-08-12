import express from "express";
import { getAllPatients, getPatientById } from "./patientService.js";

const app = express();

// GET /patients
app.get("/patients", async (req, res, next) => {
  try {
    const patients = await getAllPatients();
    res.status(200).json(patients);
  } catch (error) {
    next(error);
  }
});

app.get("/patients/:id", async (req, res, next) => {
  try {
    const patient = await getPatientById(req.params.id);
    res.status(200).json(patient);
  } catch (error) {
    next(error);
  }
});

// app.get("/", (req, res) => {
//   res.send("Hello from Express!");
// });

app.use((error, req, res, next) => {
  console.error(error);
  if (error.message === "not found") {
    res.status(404).json({ error: "No patient found with the provided ID." });
  } else {
    res.status(500).json({
      error: "An internal server erro occurred.",
    });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
