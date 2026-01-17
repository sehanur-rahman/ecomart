import items from "@/data/items.json";

export default async function ItemDetails({ params }) {
  // Next.js 15/16: params is async
  const { id } = await params;

  const itemId = Number(id);
  const item = items.find((i) => i.id === itemId);

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto p-10 text-center">
        <h2 className="text-2xl font-bold text-error">
          Item not found
        </h2>
        <p className="mt-2">
          The product you are looking for does not exist.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-10">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* LEFT: Image */}
        <div className="w-full">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-[420px] object-cover rounded-2xl shadow-md"
          />
        </div>

        {/* RIGHT: Content */}
        <div className="flex flex-col gap-6">
          <h1 className="text-4xl font-bold">
            {item.name}
          </h1>

          <p className="text-gray-600 leading-relaxed">
            {item.description}
          </p>

          <p className="text-2xl font-semibold text-primary">
            Price: ${item.price}
          </p>

          <button className="btn btn-primary w-fit">
            Add to Cart
          </button>
        </div>

      </div>

    </div>
  );
}
