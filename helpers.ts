import { promises as fs } from "fs";
import { v4 as uuidv4 } from "uuid";

const dataFile = "db.json";

interface Patient {
  id: string;
  patient_id: string;
  patient_name: string;
  gender: string;
  date_of_birth: string;
  visit_date: string;
  symptoms: string;
  diagnosis: string;
  medication: string;
  dosage: string;
}

async function readData(): Promise<Patient[]> {
  try {
    const data = await fs.readFile(dataFile, { encoding: "utf-8" });
    return JSON.parse(data);
  } catch (err) {
    console.error(
      "Failed to read data:",
      err instanceof Error ? err.message : err,
    );
    throw new Error("Error reading data file.");
  }
}

async function writeData(data: Patient[]): Promise<string> {
  try {
    await fs.writeFile(dataFile, JSON.stringify(data, null, 2));
    return "File written successfully!";
  } catch (error) {
    console.error(
      "Failed to write data:",
      error instanceof Error ? error.message : error,
    );
    throw new Error("Error writing data file.");
  }
}

async function generateUniqueId(): Promise<string> {
  return uuidv4();
}

export { readData, writeData, generateUniqueId, Patient };
