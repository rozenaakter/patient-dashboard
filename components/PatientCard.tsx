import { Patient } from "@/data/patients";
import Badge from "./Badge";

interface PatientCardProps {
  patient: Patient;
  onClick: (patient: Patient) => void;
}

// নামের initials বের করার function
function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export default function PatientCard({ patient, onClick }: PatientCardProps) {
  return (
    <div
      onClick={() => onClick(patient)}
      className="bg-white border border-gray-200 rounded-xl p-4 cursor-pointer
                 hover:shadow-md hover:border-blue-300 transition-all duration-200"
    >
      {/* Top row — Avatar + Badge */}
      <div className="flex justify-between items-start mb-3">
        <div
          className="w-10 h-10 rounded-full bg-blue-100 text-blue-700
          flex items-center justify-center text-sm font-semibold"
        >
          {getInitials(patient.name)}
        </div>
        <Badge status={patient.status} />
      </div>

      {/* Patient Info */}
      <p className="font-semibold text-gray-800 text-sm mb-1">{patient.name}</p>
      <p className="text-xs text-gray-500 mb-0.5">
        বয়স {patient.age} &bull; {patient.disease}
      </p>
      <p className="text-xs text-gray-400">{patient.doctor}</p>

      <p className="text-xs text-blue-400 mt-3">Details দেখতে click করুন →</p>
    </div>
  );
}