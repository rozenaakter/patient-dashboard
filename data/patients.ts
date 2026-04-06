export type Status = "Active" | "Recovered" | "Critical";
export interface Patient {
  id: number;
  name: string;
  age: number;
  disease: string;
  status: Status;
  doctor: string;
  phone: string;
}
export const patients: Patient[] = [
  {
    id: 1,
    name: "Ahmed Hassan",
    age: 45,
    disease: "Diabetes",
    status: "Active",
    doctor: "Dr. Rahima",
    phone: "01711-000001",
  },
  {
    id: 2,
    name: "Fatema Begum",
    age: 32,
    disease: "Hypertension",
    status: "Recovered",
    doctor: "Dr. Karim",
    phone: "01711-000002",
  },
  {
    id: 3,
    name: "Rahim Uddin",
    age: 58,
    disease: "Heart Disease",
    status: "Critical",
    doctor: "Dr. Salam",
    phone: "01711-000003",
  },
  {
    id: 4,
    name: "Nasrin Akter",
    age: 27,
    disease: "Asthma",
    status: "Active",
    doctor: "Dr. Rahima",
    phone: "01711-000004",
  },
  {
    id: 5,
    name: "Kamal Hossain",
    age: 61,
    disease: "Kidney Disease",
    status: "Active",
    doctor: "Dr. Karim",
    phone: "01711-000005",
  },
  {
    id: 6,
    name: "Sumaiya Islam",
    age: 38,
    disease: "Thyroid",
    status: "Recovered",
    doctor: "Dr. Salam",
    phone: "01711-000006",
  },
  {
    id: 7,
    name: "Mofizur Rahman",
    age: 52,
    disease: "Stroke",
    status: "Critical",
    doctor: "Dr. Salam",
    phone: "01711-000007",
  },
  {
    id: 8,
    name: "Roksana Khanam",
    age: 44,
    disease: "Arthritis",
    status: "Active",
    doctor: "Dr. Rahima",
    phone: "01711-000008",
  },

]