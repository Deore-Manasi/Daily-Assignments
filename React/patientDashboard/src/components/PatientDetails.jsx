import "./PatientDetails.css";

function PatientDetails({ patient, onClose, onToggleStatus }) {
  if (!patient) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="patient-modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div>
            <h2>Patient Details</h2>
            <p>Complete patient information</p>
          </div>

          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        {/* Patient Basic Information */}
        <div className="patient-profile">
          <div className="patient-avatar">
            {patient.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{patient.name}</h3>
            <p>Patient ID: {patient.id}</p>
          </div>

          <span className={`status-badge ${patient.status.toLowerCase()}`}>
            {patient.status}
          </span>
        </div>

        {/* Personal Information */}
        <section className="details-section">
          <h3>Personal Information</h3>

          <div className="details-grid">
            <div>
              <label>Age</label>
              <p>{patient.age} years</p>
            </div>

            <div>
              <label>Gender</label>
              <p>{patient.gender}</p>
            </div>

            <div>
              <label>Blood Group</label>
              <p>{patient.bloodGroup}</p>
            </div>

            <div>
              <label>Phone</label>
              <p>{patient.phone}</p>
            </div>

            <div>
              <label>Email</label>
              <p>{patient.email}</p>
            </div>

            <div>
              <label>Address</label>
              <p>
                {patient.address.street}, {patient.address.city},
                {patient.address.state} - {patient.address.pincode}
              </p>
            </div>
          </div>
        </section>

        {/* Medical Information */}
        <section className="details-section">
          <h3>Medical Information</h3>

          <div className="details-grid">
            <div>
              <label>Condition</label>
              <p>{patient.condition}</p>
            </div>

            <div>
              <label>Doctor</label>
              <p>{patient.doctor}</p>
            </div>

            <div>
              <label>Department</label>
              <p>{patient.department}</p>
            </div>

            <div>
              <label>Last Visit</label>
              <p>{patient.lastVisit}</p>
            </div>

            <div>
              <label>Next Appointment</label>
              <p>{patient.nextAppointment}</p>
            </div>

            <div>
              <label>Allergies</label>
              <p>
                {patient.allergies.length
                  ? patient.allergies.join(", ")
                  : "No known allergies"}
              </p>
            </div>
          </div>

          <div className="full-detail">
            <label>Medical History</label>
            <ul>
              {patient.medicalHistory.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="full-detail">
            <label>Doctor's Notes</label>
            <p>{patient.notes}</p>
          </div>
        </section>

        {/* Emergency Contact */}
        <section className="details-section">
          <h3>Emergency Contact</h3>

          <div className="details-grid">
            <div>
              <label>Name</label>
              <p>{patient.emergencyContact.name}</p>
            </div>

            <div>
              <label>Relationship</label>
              <p>{patient.emergencyContact.relation}</p>
            </div>

            <div>
              <label>Phone</label>
              <p>{patient.emergencyContact.phone}</p>
            </div>
          </div>
        </section>

        {/* Status Toggle */}
        <section className="status-section">
          <div>
            <h3>Patient Status</h3>
            <p>Change the current patient status.</p>
          </div>

          <button
            className={`status-toggle ${
              patient.status === "Active" ? "make-inactive" : "make-active"
            }`}
            onClick={() => onToggleStatus(patient.id)}
          >
            {patient.status === "Active"
              ? "Mark as Inactive"
              : "Mark as Active"}
          </button>
        </section>
      </div>
    </div>
  );
}

export default PatientDetails;
