import express, { Router, Request, Response, NextFunction } from "express";
import {
  createNewPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
} from "../services/patientService";
import { Patient } from "../helpers";

const router: Router = express.Router();

router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patients = await getAllPatients();
    res.status(200).json(patients);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patient = await getPatientById(req.params.id as string);
    res.status(200).json(patient);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patient: Patient = await createNewPatient(req.body);
    res.status(201).json(patient);
  } catch (error: any) {
    next(error);
  }
});

router.put("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const updatedPatient: Patient = await updatePatient(
      req.params.id as string,
      req.body,
    );
    res.status(200).json(updatedPatient);
  } catch (error: any) {
    next(error);
  }
});

router.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await deletePatient(req.params.id as string);
      res.status(204).end();
    } catch (error: any) {
      next(error);
    }
  },
);

export default router;
