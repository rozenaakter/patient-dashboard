import { Patient } from "@/data/patients";

interface StatsBarProps {
  patients: Patient[];
}

export default function StatsBar({ patients }: StatsBarProps) {
  const stats = [
    {
      label: "Total",
      value: patients.length,
      bg: "bg-gray-100",
      text: "text-gray-800",
    },
    {
      label: "Active",
      value: patients.filter((p) => p.status === "Active").length,
      bg: "bg-blue-50",
      text: "text-blue-800",
    },
    {
      label: "Critical",
      value: patients.filter((p) => p.status === "Critical").length,
      bg: "bg-red-50",
      text: "text-red-800",
    },
    {
      label: "Recovered",
      value: patients.filter((p) => p.status === "Recovered").length,
      bg: "bg-green-50",
      text: "text-green-800",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`${stat.bg} rounded-xl px-4 py-3`}
        >
          <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
          <p className={`text-2xl font-semibold ${stat.text}`}>
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}