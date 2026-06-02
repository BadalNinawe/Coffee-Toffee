const StatsCard = ({ title, value, icon }) => {
  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm border hover:shadow-md transition-all duration-300">
      <div className="text-[#7b3f2a] mb-3">
        {icon}
      </div>

      <p className="text-sm text-gray-500">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-1">
        {value}
      </h3>
    </div>
  );
};

export default StatsCard;