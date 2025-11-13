export default function CardItem({ title, value, icon }: any) {
  return (
    <div className="bg-white shadow-sm rounded-xl p-5 border border-blue-100 flex justify-between items-center hover:shadow-md transition">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h2 className="text-2xl font-bold text-blue-600">{value}</h2>
      </div>
      <div className="text-blue-400">{icon}</div>
    </div>
  );
}
