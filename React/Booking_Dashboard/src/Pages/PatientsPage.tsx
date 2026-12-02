import { useState, useEffect } from "react";
import Table, { type TableColumn } from "../Components/Common/Table";
import { getPatients } from "../Services/PatientService";
import type { Patient } from "../Types/PatientTypes";
import Form, { type FormField } from "../Components/Common/Form";

import "./PatientsPage.css";

// interface Patient {
//   id: number;
//   name: string;
//   age: number;
//   email: string;
//   phone: string;
//   status: string;
// }

//const patients = await getPatients(); // Fetch patients from the service

const patientColumns: TableColumn<Patient>[] = [
  { header: "Patient Name", accessor: "name" },
  { header: "Email", accessor: "email" },
  { header: "Phone", accessor: "phone" },
  { header: "Website", accessor: "website" },
];

const patientFields: FormField[] = [
  { name: "name", label: "Patient Name", type: "text", required: true },
  { name: "username", label: "Username", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
  { name: "website", label: "Website", type: "text" },
  { name: "street", label: "Street", type: "text" },
  { name: "suite", label: "Suite", type: "text" },
  { name: "city", label: "City", type: "text" },
  { name: "zipcode", label: "Zipcode", type: "text" },
  { name: "companyName", label: "Company Name", type: "text" },
];

//Add a new patient to the list and update LocalStorage

function PatientsPage() {
  const [showForm, setShowForm] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [highlightedRowId, setHighlightedRowId] = useState<number | null>(null);

  const [patients, setPatients] = useState<Patient[]>(() => {
    const storedPatients = localStorage.getItem("patients");

    return storedPatients ? JSON.parse(storedPatients) : [];
  });

  const [loading, setLoading] = useState(true);
  //Adding patient
  const handleAddPatient = (formData: Record<string, string>) => {
    const newPatient: Patient = {
      id: Math.max(0, ...patients.map((patient) => patient.id)) + 1,

      name: formData.name,
      username: formData.username,
      email: formData.email,
      phone: formData.phone,
      website: formData.website,

      address: {
        street: formData.street,
        suite: formData.suite,
        city: formData.city,
        zipcode: formData.zipcode,
        geo: {
          lat: "",
          lng: "",
        },
      },

      company: {
        name: formData.companyName,
        catchPhrase: "",
        bs: "",
      },

      status: patients.length % 2 === 0 ? "Active" : "New", // Alternate between Active and New for demonstration
    };

    const updatedPatients = [...patients, newPatient];

    setPatients(updatedPatients);

    localStorage.setItem("patients", JSON.stringify(updatedPatients));

    setShowForm(false);
  };
  //Api call for the data
  useEffect(() => {
    const initializePatients = async () => {
      const storedPatients = localStorage.getItem("patients");

      // If data already exists, don't call API
      if (storedPatients !== null) {
        setLoading(false);
        return;
      }

      try {
        const data = await getPatients();

        // Save API data into LocalStorage
        localStorage.setItem("patients", JSON.stringify(data));

        // Update React state
        setPatients(data);
      } catch (error) {
        console.error("Failed to fetch patients:", error);
      } finally {
        setLoading(false);
      }
    };

    initializePatients();
  }, []);

  //Filter patients based on search term
  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  //Delete patient

  const handleDeletePatient = (patientId: number) => {
    setHighlightedRowId(patientId);

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?",
    );

    if (confirmDelete) {
      const updatedPatients = patients.filter(
        (patient) => patient.id !== patientId,
      );

      setPatients(updatedPatients);

      localStorage.setItem("patients", JSON.stringify(updatedPatients));
    }

    setHighlightedRowId(null);
  };
  return (
    <div className="patients-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Patient Management</h1>
          <p>Manage patient records and personal information.</p>
        </div>

        <button className="add-patient-btn" onClick={() => setShowForm(true)}>
          + Add Patient
        </button>
      </div>

      {/* Statistics */}
      <div className="patient-stats">
        <div className="stat-card">
          <span>Total Patients</span>
          <h2>{patients.length}</h2>
          <p>Registered patients</p>
        </div>

        <div className="stat-card">
          <span>Active Patients</span>
          <h2>{patients.filter((p) => p.status === "Active").length}</h2>
          <p>Currently active</p>
        </div>

        <div className="stat-card">
          <span>New Patients</span>
          <h2>{patients.filter((p) => p.status === "New").length}</h2>
          <p>Recently registered</p>
        </div>
      </div>

      {/* Patient List */}
      <div className="patient-list-section">
        <div className="patient-list-header">
          <div>
            <h2>All Patients</h2>
            <p>View and manage patient information.</p>
          </div>

          <input
            type="text"
            placeholder="Search patients..."
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {showForm && (
          <Form
            title="Add New Patient"
            fields={patientFields}
            onClose={() => setShowForm(false)}
            onSubmit={handleAddPatient}
          />
        )}
        {/* Table will be added here */}
        <div className="patient-table-placeholder">
          {/* <p>Patient records will appear here.</p> */}
          {loading ? (
            <p>Loading patients...</p>
          ) : (
            <Table
              columns={patientColumns}
              data={filteredPatients}
              getRowKey={(patient) => patient.id}
              emptyMessage="No patients available."
              onRowDoubleClick={(patient) => handleDeletePatient(patient.id)}
              highlightedRowKey={highlightedRowId}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default PatientsPage;
