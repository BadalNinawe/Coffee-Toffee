const Tiers = ({
  emoji,
  name,
  price,
  count,
  bg,
}) => {
  return (
    <div
      className={`bg-gradient-to-br ${bg} rounded-3xl p-6 border shadow-sm hover:shadow-lg transition duration-300`}
    >
      <div className="text-5xl">{emoji}</div>

      <h4 className="font-bold text-2xl mt-4">
        {name}
      </h4>

      <p className="text-gray-600">
        {price}
      </p>

      <p className="mt-4 font-semibold text-[#7b3f2a]">
        {count} Members
      </p>
    </div>
  );
};

export default Tiers;