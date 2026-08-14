import { readData, generateUniqueId, writeData, Patient } from "../helpers";

async function getAllPatients(): Promise<Patient[]> {
  return await readData();
}

async function getPatientById(id: string): Promise<Patient> {
  const patients = await readData();

  const patient = patients.find((patient) => patient.id === id);

  if (!patient) throw new Error("not found");
  return patient;
}

async function createNewPatient(
  patient: Omit<Patient, "id">,
): Promise<Patient> {
  const patients = await readData();
  const newId = await generateUniqueId();
  const newPatient: Patient = { id: newId, ...patient };

  patients.push(newPatient);
  await writeData(patients);
  return newPatient;
}

async function updatePatient(
  id: string,
  newPatientData: Omit<Patient, "id">,
): Promise<Patient> {
  let patients: Patient[] = await readData();
  const index = patients.findIndex((patient) => patient.id === id);

  if (index !== -1) {
    patients[index] = { id: patients[index].id, ...newPatientData };
    await writeData(patients);
    return patients[index];
  } else {
    throw new Error("not found");
  }
}

async function deletePatient(id: string): Promise<void> {
  let patients: Patient[] = await readData();
  const originalLength = patients.length;
  patients = patients.filter((patient) => patient.id !== id);

  if (patients.length === originalLength) {
    throw new Error("not found");
  } else {
    await writeData(patients);
  }
}

export {
  getAllPatients,
  getPatientById,
  createNewPatient,
  updatePatient,
  deletePatient,
};
