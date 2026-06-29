import Link from "next/link";

type CollectionProps = {
  searchQuery: string;
};

export default function Collection({ searchQuery }: CollectionProps) {
  const categories = [
    {
      name: "Pants",
      image: "/products/Pants3.jpg",
      slug: "pants",
    },
    {
      name: "Sweatshirts",
      image: "/products/Quaterzip3.jpg",
      slug: "sweatshirts",
    },
    {
      name: "T-Shirts",
      image: "/products/Greyshirt.jpg",
      slug: "tshirts",
    },
    {
      name: "Button Down Shirt",
      image: "/products/GreenButtonDown.png",
      slug: "buttondown-shirt",
    },
  ];

  // 🔍 OPTIONAL: filter categories based on search
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="bg-white py-24 px-6 md:px-16">
      
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl text-[#0A4834]">
          Collection
        </h2>

        <div className="w-16 h-[1px] bg-[#9F8151] mx-auto my-6"></div>

        <p className="text-gray-500 max-w-md mx-auto text-sm md:text-base">
          A refined selection of timeless pieces.
        </p>
      </div>

      {/* CATEGORY GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10" id="collection">
        {filteredCategories.map((category, index) => (
          <Link href={`/collection/${category.slug}`} key={index}>
            <div className="group cursor-pointer">
              
              <div className="overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-[400px] object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-4 text-center">
                <h3 className="text-[#0A4834] font-medium tracking-wide">
                  {category.name}
                </h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}