import Link from "next/link";

export default function ItemCard({ item }) {
    return (
        <div className="card h-full bg-base-100 rounded-2xl shadow-md hover:shadow-xl transition duration-300 flex flex-col">

            {/* Image */}
            <figure className="h-56 overflow-hidden rounded-t-2xl">
                <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                />
            </figure>

            {/* Content */}
            <div className="card-body gap-2 flex flex-col flex-grow">

                <h2 className="text-xl font-bold">
                    {item.name}
                </h2>

                <p className="text-sm text-gray-500 line-clamp-1">
                    {item.description}
                </p>

                <p className="text-lg font-semibold text-primary">
                    Price: ${item.price}
                </p>

                {/* Button always at bottom */}
                <div className="mt-auto">
                    <Link
                        href={`/items/${item.id}`}
                        className="btn btn-primary w-full text-white rounded-full"
                    >
                        View Details
                    </Link>
                </div>

            </div>

        </div>
    );
}
