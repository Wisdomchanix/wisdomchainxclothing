import Link from "next/link";
const data: Record<string, any[]> = {
  pants: [
    {
      name: "Double Pleated Trousers",
      price: "₦25,000",
      image: "/products/Pants3.jpg",
      slug: "double-pleated-trousers",
    },
    {
      name: "Flare Fit Pants",
      price: "₦25,000",
      image: "/products/Pants2.jpg",
      slug: "flare-fit-pants",
    },
    {
      name: "Single Pleated Pants",
      price: "₦25,000",
      image: "/products/Pants1.jpg",
      slug: "single-pleated-pants",
    },
    {
      name: "SidePocket Fit Pants",
      price: "₦25,000",
      image: "/products/Pants4.jpg",
      slug: "sidepocket-fit-pants",
    },
    // {
    //   name: "Single Pleated Pants",
    //   price: "₦25,000",
    //   image: "/products/Pants5.jpg",
    //   slug: "single-pleated-fit-pants",
    // },
  ],
  sweatshirts: [
    {
      name: "Classic QuaterZips",
      price: "₦25,000",
      image: "/products/Quaterzip3.jpg",
      slug: "classic-quaterzips",
    },
    {
      name: "Classic Sweatshirts",
      price: "₦25,000",
      image: "/products/Quaterzip 1.jpg",
      slug: "classic-sweatshirts",
    },
    {
      name: "Button Sweatshirts",
      price: "₦25,000",
      image: "/products/Quaterzip2.jpg",
      slug: "button-sweatshirts",
    },
    {
      name: "Ribbed Sweatshirts",
      price: "₦25,000",
      image: "/products/Quaterzip4.jpg",
      slug: "ribbed-sweatshirts",
    }
  ],
  tshirts: [
    {
      name: "Meshed T-shirts",
      price: "₦25,000",
      image: "/products/Greyshirt.jpg",
      slug: "meshed-tshirt",
    },
    {
      name: "Ribbed T-shirts",
      price: "₦25,000",
      image: "/products/Greyshirt.jpg",
      slug: "meshed-tshirt",
    },
  ],
  "buttondown-shirt": [
    {
      name: "Button Down Shirts",
      price: "₦25,000",
      image: "/products/GreenButtonDown.png",
      slug: "buttondown-shirt",
    },
  ],
};

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  // ✅ THIS IS THE FIX
  const { category } = await params;

  const normalizedCategory = category.toLowerCase().trim();
  const products = data[normalizedCategory];

  return (
    <section className="bg-white min-h-screen pt-32 pb-24 px-6 md:px-16">

      {/* Title */}
      <h1 className="text-4xl font-lato text-[#0A4834] mb-10 capitalize text-center ">
        {normalizedCategory.replace("-", " ")}
      </h1>

      {/* If no products */}
      {!products && (
        <p className="text-gray-400">No products found.</p>
      )}

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {products?.map((product, index) => (

          <Link href={`/product/${product.slug}`} key={index}>
            <div className="group cursor-pointer transition-all duration-500 hover:-translate-y-1">

              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[400px] object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-4 text-center">
                <h3 className="text-[#0A4834]">
                  {product.name}
                </h3>

                <p className="text-[#9F8151] text-sm">
                  {product.price}
                </p>
              </div>

            </div>
          </Link>

        ))}
      </div>
    </section>
  );
}