import items from "@/data/items.json";
import ItemCard from "@/components/ItemCard";

export default function ItemsPage() {
  return (
    <div className="p-10 bg-base-200">
      <h1 className="text-4xl font-bold text-center mb-10">
        Eco-Friendly Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {items.map(item => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
