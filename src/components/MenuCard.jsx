function MenuCard({ item }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img
        src={item.image}
        alt={item.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-semibold text-red-800">
          {item.name}
        </h3>

        <p className="mt-2 text-gray-600 text-sm">
          {item.description}
        </p>

        <p className="mt-4 font-bold text-amber-600">
          {item.price}
        </p>
      </div>
    </div>
  );
}

export default MenuCard;
