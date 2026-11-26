export type Status = "active" | "inactive";
export type StatusFilter = "all" | Status;

export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  condition: string;
  phone: string;
  address: string;
  status: Status;
}

export const patientList: Patient[] = [
  {
    id: 1,
    name: "Asha Patil",
    age: 34,
    gender: "Female",
    condition: "Diabetes",
    phone: "9876543210",
    address: "Pune",
    status: "active",
  },
  {
    id: 2,
    name: "Rahul Sharma",
    age: 45,
    gender: "Male",
    condition: "Hypertension",
    phone: "9876501234",
    address: "Nashik",
    status: "inactive",
  },
  {
    id: 3,
    name: "Neha Joshi",
    age: 28,
    gender: "Female",
    condition: "Asthma",
    phone: "9123456780",
    address: "Mumbai",
    status: "active",
  },
  {
    id: 4,
    name: "Vikram Rao",
    age: 60,
    gender: "Male",
    condition: "Arthritis",
    phone: "9988776655",
    address: "Pune",
    status: "inactive",
  },
  {
    id: 5,
    name: "Priya Kulkarni",
    age: 39,
    gender: "Female",
    condition: "Migraine",
    phone: "9012345678",
    address: "Nagpur",
    status: "active",
  },
  {
    id: 6,
    name: "Amit Deshmukh",
    age: 52,
    gender: "Male",
    condition: "Heart Disease",
    phone: "9898989898",
    address: "Nashik",
    status: "active",
  },
  {
    id: 7,
    name: "Sneha More",
    age: 23,
    gender: "Female",
    condition: "Anemia",
    phone: "9765432109",
    address: "Pune",
    status: "inactive",
  },
  {
    id: 8,
    name: "Rohan Jadhav",
    age: 41,
    gender: "Male",
    condition: "Back Pain",
    phone: "9654321098",
    address: "Satara",
    status: "active",
  },
  {
    id: 9,
    name: "Kavita Shinde",
    age: 67,
    gender: "Female",
    condition: "Osteoporosis",
    phone: "9543210987",
    address: "Kolhapur",
    status: "inactive",
  },
  {
    id: 10,
    name: "Sameer Khan",
    age: 31,
    gender: "Male",
    condition: "Allergy",
    phone: "9432109876",
    address: "Mumbai",
    status: "active",
  },
];
