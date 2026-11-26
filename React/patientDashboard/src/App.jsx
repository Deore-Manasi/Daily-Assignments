import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PatientCard from "./components/PatientCard";
import PatientDetails from "./components/PatientDetails";
import SearchFilter from "./components/SearchFilter";

import { patients } from "./utils/helper";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientList, setPatientList] = useState(patients);

  // Search and Filter
  const filteredPatients = patientList.filter((p) => {
    const matchesSearch = p.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "All" || p.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Get latest selected patient information
  const selectedPatientData =
    patientList.find((p) => p.id === selectedPatient) || null;

  // Toggle Patient Status
  const togglePatientStatus = (id) => {
    setPatientList((prevPatients) =>
      prevPatients.map((patient) =>
        patient.id === id
          ? {
              ...patient,
              status: patient.status === "Active" ? "Inactive" : "Active",
            }
          : patient,
      ),
    );
  };

  return (
    <div className="app">
      {/* Navbar */}
      <Navbar
        total={patientList.length}
        active={patientList.filter((p) => p.status === "Active").length}
        inactive={patientList.filter((p) => p.status === "Inactive").length}
      />

      {/* Search and Filter */}
      <SearchFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

      {/* Patient Cards */}
      <main className="patient-grid">
        {filteredPatients.map((p) => (
          <PatientCard
            key={p.id}
            {...p}
            onViewDetails={(id) => setSelectedPatient(id)}
          />
        ))}
      </main>

      {/* Patient Details Modal */}
      {selectedPatientData && (
        <PatientDetails
          patient={selectedPatientData}
          onClose={() => setSelectedPatient(null)}
          onToggleStatus={togglePatientStatus}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
