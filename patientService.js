import { readData } from "./helpers.js";

async function getAllPatients() {
  return await readData();
}

async function getPatientById(id) {
  const patients = await readData();

  const patient = patients.find((patient) => patient.id === id);

  if (!patient) throw new Error("not found");
  return patient;
}

export { getAllPatients, getPatientById };
