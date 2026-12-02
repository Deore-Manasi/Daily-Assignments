export type AppointmentStatus = "Scheduled" | "Completed" | "Cancelled";

export interface Appointment {
  id: number;
  patientId: number;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  status: AppointmentStatus;
}

export type CreateAppointment = Omit<Appointment, "id">;
