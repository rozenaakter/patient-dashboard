import { Patient } from "@/data/patients";
import Badge from "./Badge";

interface ModalProps {
  patient: Patient | null;
  onClose: () => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export default function Modal({ patient, onClose }: ModalProps) {
  // patient না থাকলে কিছু render করবো না
  if (!patient) return null;

  const rows = [
    { label: "বয়স", value: `${patient.age} বছর` },
    { label: "রোগ", value: patient.disease },
    { label: "ডাক্তার", value: patient.doctor },
    { label: "ফোন", value: patient.phone },
    {
      label: "বিশেষ নোট",
      value: patient.age > 50 ? "Senior patient — extra care needed" : "Regular monitoring",
    },
  ];

  return (
    // Backdrop — click করলে modal বন্ধ হবে
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
    >
      {/* Modal Box — এর ভেতরে click করলে বন্ধ হবে না */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-gray-800">Patient Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl leading-none"
          >
            ✕
          </button>
        </div>

        {/* Avatar + Name */}
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
          <div
            className="w-12 h-12 rounded-full bg-blue-100 text-blue-700
                          flex items-center justify-center font-semibold"
          >
            {getInitials(patient.name)}
          </div>
          <div>
            <p className="font-semibold text-gray-800">{patient.name}</p>
            <Badge status={patient.status} />
          </div>
        </div>

        {/* Info Rows */}
        <div className="space-y-2">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex justify-between py-2 border-b border-gray-100"
            >
              <span className="text-sm text-gray-400">{row.label}</span>
              <span className="text-sm font-medium text-gray-700">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}