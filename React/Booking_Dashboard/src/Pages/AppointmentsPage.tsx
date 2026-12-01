import "./AppointmentsPage.css";
import Table, { type TableColumn } from "../Components/Common/Table";

interface Appointment {
  id: number;
  patientName: string;
  date: string;
  time: string;
  status: string;
}

const appointmentColumns: TableColumn<Appointment>[] = [
  { header: "Patient Name", accessor: "patientName" },
  { header: "Date", accessor: "date" },
  { header: "Time", accessor: "time" },
  { header: "Status", accessor: "status" },
];

const appointments: Appointment[] = [
  {
    id: 1,
    patientName: "John Smith",
    date: "2026-12-02",
    time: "10:30 AM",
    status: "Scheduled",
  },
  {
    id: 2,
    patientName: "Sarah Wilson",
    date: "2026-12-03",
    time: "02:00 PM",
    status: "Completed",
  },
];

function AppointmentsPage() {
  return (
    <div className="appointments-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Appointment Management</h1>
          <p>Schedule and manage patient appointments.</p>
        </div>

        <button className="book-appointment-btn">+ Book Appointment</button>
      </div>

      {/* Statistics */}
      <div className="appointment-stats">
        <div className="appointment-stat-card">
          <span>Total Appointments</span>
          <h2>--</h2>
        </div>

        <div className="appointment-stat-card">
          <span>Scheduled</span>
          <h2>--</h2>
        </div>

        <div className="appointment-stat-card">
          <span>Completed</span>
          <h2>--</h2>
        </div>
      </div>

      {/* Appointment List */}
      <div className="appointment-list-section">
        <div className="appointment-list-header">
          <div>
            <h2>All Appointments</h2>
            <p>View and manage scheduled appointments.</p>
          </div>

          <input type="text" placeholder="Search appointments..." />
        </div>

        <div className="appointment-table-placeholder">
          {/* <p>Appointment records will appear here.</p> */}
          <Table
            columns={appointmentColumns}
            data={appointments}
            getRowKey={(appointment) => appointment.id}
          />
        </div>
      </div>
    </div>
  );
}

export default AppointmentsPage;
