import type { Patient, PatientApiResponse } from "../Types/PatientTypes";

const PATIENTS_API_URL = "https://jsonplaceholder.typicode.com/users";

// Fetch all patients from the API
export async function getPatients(): Promise<Patient[]> {
  const response = await fetch(PATIENTS_API_URL);

  // Check whether the API request was successful
  if (!response.ok) {
    throw new Error(`Failed to fetch patients. Status: ${response.status}`);
  }

  // Convert the API response into JavaScript data
  const users = (await response.json()) as PatientApiResponse[];

  // Transform API users into our application's Patient structure
  const patients: Patient[] = users.map((user) => ({
    ...user,
    status: "Active",
  }));

  return patients;
}
