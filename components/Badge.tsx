import { Status } from "@/data/patients";
const statusConfig: Record<Status, { bg: string; text: string }> = {
  Active: {
    bg: "bg-blue-100 text-blue-700",
    text: "Active",
  },
  Recovered: {
    bg: "bg-green-100 text-green-700",
    text: "Recovered",
  },
  Critical: {
    bg: "bg-red-100 text-red-700",
    text: "Critical",
  },
};

interface BadgeProps {
  status: Status;
}

export default function Badge({ status }: BadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={`text-xs font-medium px-2 py-0.5 rounded-full ${config.bg}`}
    >
      {config.text}
    </span>
  );
}