export interface PatientAddress {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}

export interface PatientCompany {
  name: string;
  catchPhrase: string;
  bs: string;
}

// Structure received from JSONPlaceholder API
export interface PatientApiResponse {
  id: number;
  name: string;
  username: string;
  email: string;
  address: PatientAddress;
  phone: string;
  website: string;
  company: PatientCompany;
}

// Structure used inside our CareSync application
export interface Patient extends PatientApiResponse {
  status: "Active" | "Inactive" | "New" | "Archived";
}

// Data required when creating a new patient
export type CreatePatient = Omit<Patient, "id" | "status">;

// Data required when updating a patient
export type UpdatePatient = Partial<CreatePatient>;
