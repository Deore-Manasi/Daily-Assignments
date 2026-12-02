import { useEffect, useState } from "react";

import "./AppointmentsPage.css";

import Table, { type TableColumn } from "../Components/Common/Table";

import Form, { type FormField } from "../Components/Common/Form";

import type { Patient } from "../Types/PatientTypes";

import type {
  Appointment,
  AppointmentStatus,
  CreateAppointment,
} from "../Types/AppointmentTypes";

// Generate a local date string with an offset in days
const getDateOffset = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + days);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Initial appointment dataset using existing patients
const createInitialAppointments = (patients: Patient[]): Appointment[] => {
  return patients.slice(0, 3).map((patient, index) => ({
    id: index + 1,
    patientId: patient.id,
    doctorName: "Dr. Ananya Sharma",
    date: getDateOffset(index + 1),
    time: ["10:30", "12:00", "15:30"][index],
    reason: ["General Checkup", "Follow-up", "Health Consultation"][index],
    status: "Scheduled",
  }));
};

function AppointmentsPage() {
  // Patient data from existing LocalStorage
  const [patients] = useState<Patient[]>(() => {
    const storedPatients = localStorage.getItem("patients");

    return storedPatients ? (JSON.parse(storedPatients) as Patient[]) : [];
  });

  // Appointment states
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  // Initialize appointment data
  useEffect(() => {
    const storedAppointments = localStorage.getItem("appointments");

    if (storedAppointments !== null) {
      setAppointments(JSON.parse(storedAppointments) as Appointment[]);
    } else {
      const initialAppointments = createInitialAppointments(patients);

      localStorage.setItem("appointments", JSON.stringify(initialAppointments));

      setAppointments(initialAppointments);
    }

    setLoading(false);
  }, []);

  // Appointment form fields
  const appointmentFields: FormField[] = [
    {
      name: "patientId",
      label: "Select Patient",
      type: "select",
      required: true,
      options: patients.map((patient) => ({
        label: patient.name,
        value: String(patient.id),
      })),
    },
    {
      name: "doctorName",
      label: "Doctor Name",
      type: "text",
      required: true,
      placeholder: "Enter doctor name",
    },
    {
      name: "date",
      label: "Appointment Date",
      type: "date",
      required: true,
    },
    {
      name: "time",
      label: "Appointment Time",
      type: "time",
      required: true,
    },
    {
      name: "reason",
      label: "Appointment Reason",
      type: "text",
      required: true,
      placeholder: "Enter appointment reason",
    },
  ];

  // Add appointment
  const handleAddAppointment = (formData: Record<string, string>) => {
    const appointmentData: CreateAppointment = {
      patientId: Number(formData.patientId),
      doctorName: formData.doctorName,
      date: formData.date,
      time: formData.time,
      reason: formData.reason,
      status: "Scheduled",
    };

    const newAppointment: Appointment = {
      id: Math.max(0, ...appointments.map((appointment) => appointment.id)) + 1,
      ...appointmentData,
    };

    const updatedAppointments = [...appointments, newAppointment];

    setAppointments(updatedAppointments);

    localStorage.setItem("appointments", JSON.stringify(updatedAppointments));

    setShowForm(false);
  };

  // Update appointment status
  const handleStatusChange = (
    appointmentId: number,
    newStatus: AppointmentStatus,
  ) => {
    const updatedAppointments = appointments.map((appointment) =>
      appointment.id === appointmentId
        ? { ...appointment, status: newStatus }
        : appointment,
    );

    setAppointments(updatedAppointments);

    localStorage.setItem("appointments", JSON.stringify(updatedAppointments));
  };

  // Delete appointment
  const handleDeleteAppointment = (appointmentId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this appointment?",
    );

    if (!confirmDelete) return;

    const updatedAppointments = appointments.filter(
      (appointment) => appointment.id !== appointmentId,
    );

    setAppointments(updatedAppointments);

    localStorage.setItem("appointments", JSON.stringify(updatedAppointments));
  };

  // Search appointments
  const filteredAppointments = appointments.filter((appointment) => {
    const patient = patients.find((p) => p.id === appointment.patientId);

    return (
      patient?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.reason.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Table columns
  const appointmentColumns: TableColumn<Appointment>[] = [
    {
      header: "Patient Name",
      accessor: "patientId",
      render: (appointment) =>
        patients.find((p) => p.id === appointment.patientId)?.name ??
        "Unknown Patient",
    },
    {
      header: "Doctor",
      accessor: "doctorName",
    },
    {
      header: "Date",
      accessor: "date",
    },
    {
      header: "Time",
      accessor: "time",
    },
    {
      header: "Reason",
      accessor: "reason",
    },
    {
      header: "Status",
      accessor: "status",
      render: (appointment) => (
        <select
          className={`appointment-status ${appointment.status.toLowerCase()}`}
          value={appointment.status}
          onChange={(event) =>
            handleStatusChange(
              appointment.id,
              event.target.value as AppointmentStatus,
            )
          }
          onClick={(event) => event.stopPropagation()}
          onDoubleClick={(event) => event.stopPropagation()}
        >
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      ),
    },
  ];

  return (
    <div className="appointments-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Appointment Management</h1>
          <p>Schedule and manage patient appointments.</p>
        </div>

        <button
          className="book-appointment-btn"
          onClick={() => setShowForm(true)}
          disabled={patients.length === 0}
        >
          + Book Appointment
        </button>
      </div>

      {/* Statistics */}
      <div className="appointment-stats">
        <div className="appointment-stat-card">
          <span>Total Appointments</span>
          <h2>{appointments.length}</h2>
        </div>

        <div className="appointment-stat-card">
          <span>Scheduled</span>
          <h2>{appointments.filter((a) => a.status === "Scheduled").length}</h2>
        </div>

        <div className="appointment-stat-card">
          <span>Completed</span>
          <h2>{appointments.filter((a) => a.status === "Completed").length}</h2>
        </div>
      </div>

      {/* Appointment List */}
      <div className="appointment-list-section">
        <div className="appointment-list-header">
          <div>
            <h2>All Appointments</h2>
            <p>View and manage scheduled appointments.</p>
          </div>

          <input
            type="text"
            placeholder="Search appointments..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        {/* Common Form */}
        {showForm && (
          <Form
            title="Book New Appointment"
            fields={appointmentFields}
            onClose={() => setShowForm(false)}
            onSubmit={handleAddAppointment}
          />
        )}

        {/* Appointment Table */}
        <div className="appointment-table-placeholder">
          {loading ? (
            <p>Loading appointments...</p>
          ) : (
            <Table
              columns={appointmentColumns}
              data={filteredAppointments}
              getRowKey={(appointment) => appointment.id}
              emptyMessage="No appointments available."
              onRowDoubleClick={(appointment) =>
                handleDeleteAppointment(appointment.id)
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default AppointmentsPage;
