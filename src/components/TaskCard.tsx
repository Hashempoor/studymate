"use client";

interface TaskCardProps {
  title: string;
  hours: number;
  color?: string;
}

export default function TaskCard({ title, hours, color }: TaskCardProps) {
  return (
    <div
      className={`p-4 rounded-2xl shadow-sm border border-gray-100 ${color} hover:shadow-md transition`}
    >
      <h3 className="font-semibold text-gray-700 text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-500">{hours} ساعت</p>
      <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
        <div
          className="bg-green-400 h-2 rounded-full transition-all"
          style={{ width: `${Math.min(hours * 10, 100)}%` }}
        ></div>
      </div>
    </div>
  );
}
