import ProductDetails from "@/app/components/ProductDetails";

const products: any = {
  "double-pleated-trousers": {
    name: "Double Pleated Trousers",
    price: "₦25,000",
    description:
      "Crafted for timeless elegance, featuring a structured silhouette and refined finish.",

    colors: [
      {
        name: "Grey",
        value: "#62615f",
        image: "/products/Pants3.jpg",
      },
      {
        name: "Brown",
        value: "#8B7355",
        image: "/products/Pants2.jpg",
      },
      {
        name: "Cream",
        value: "#e4d4c3",
        image: "/products/Pants1.jpg",
      },
    ],
  },

  "flare-fit-pants": {
    name: "Flare Fit Pants",
    price: "₦25,000",
    description:
      "Classic silhouette with refined tailoring.",

    colors: [
      {
        name: "Stone",
        value: "#D9D0C3",
        image: "/products/Pants2.jpg",
      },
      {
        name: "Dark",
        value: "#1F1F1F",
        image: "/products/Pants4.jpg",
      },
      {
        name: "Beige",
        value: "#C2A878",
        image: "/products/Pants3.jpg",
      },
    ],
  },

  "single-pleated-pants": {
    name: "Single Pleated Pants",
    price: "₦25,000",
    description:
      "Elegant proportions designed for effortless sophistication.",

    colors: [
      {
        name: "Cream",
        value: "#F5F1E8",
        image: "/products/Pants1.jpg",
      },
      {
        name: "Graphite",
        value: "#303030",
        image: "/products/Pants4.jpg",
      },
    ],
  },

  "sidepocket-fit-pants": {
    name: "SidePocket Fit Pants",
    price: "₦25,000",
    description:
      "Relaxed tailoring with luxury finishing.",

    colors: [
      {
        name: "Beige",
        value: "#B69B74",
        image: "/products/Pants4.jpg",
      },
      {
        name: "Forest",
        value: "#0A4834",
        image: "/products/Pants3.jpg",
      },
    ],
  },

  "classic-quaterzips": {
    name: "Classic QuaterZips",
    price: "₦25,000",
    description:
      "Minimal and versatile for timeless wardrobes.",

    colors: [
      {
        name: "Ivory",
        value: "#F7F6F3",
        image: "/products/Quaterzip3.jpg",
      },
      {
        name: "Green",
        value: "#0A4834",
        image: "/products/Quaterzip2.jpg",
      },
      {
        name: "Charcoal",
        value: "#262626",
        image: "/products/Quaterzip4.jpg",
      },
    ],
  },

  "classic-sweatshirts": {
    name: "Classic Sweatshirts",
    price: "₦25,000",
    description:
      "Understated luxury for everyday elegance.",

    colors: [
      {
        name: "White",
        value: "#FFFFFF",
        image: "/products/Quaterzip 1.jpg",
      },
      {
        name: "Sand",
        value: "#D7C7A8",
        image: "/products/Quaterzip2.jpg",
      },
    ],
  },

  "button-sweatshirts": {
    name: "Button Sweatshirts",
    price: "₦25,000",
    description:
      "Modern layering with old money refinement.",

    colors: [
      {
        name: "Cream",
        value: "#EEE7DB",
        image: "/products/Quaterzip2.jpg",
      },
      {
        name: "Black",
        value: "#161616",
        image: "/products/Quaterzip3.jpg",
      },
    ],
  },

  "ribbed-sweatshirts": {
    name: "Ribbed Sweatshirts",
    price: "₦25,000",
    description:
      "Premium texture and elevated comfort.",

    colors: [
      {
        name: "Ivory",
        value: "#F8F6F2",
        image: "/products/Quaterzip4.jpg",
      },
      {
        name: "Green",
        value: "#0A4834",
        image: "/products/Quaterzip3.jpg",
      },
    ],
  },

  "meshed-tshirt": {
    name: "knitted-tshirts",
    price: "₦25,000",
    description:
      "Soft knit construction with timeless appeal.",

    colors: [
      {
        name: "Grey",
        value: "#D5D5D5",
        image: "/products/Greyshirt.jpg",
      },
      {
        name: "White",
        value: "#FFFFFF",
        image: "/products/Greyshirt.jpg",
      },
    ],
  },

  "buttondown-shirt": {
    name: "Boxy Soho Weave Applique Textured Button Up Shirt",
    price: "₦25,000",
    description:
      "Soft knit construction with timeless appeal.",

    colors: [
      {
        name: "Black",
        value: "#080000",
        image: "/products/BlackButtonDown.png",
      },
      {
        name: "Green",
        value: "#115834",
        image: "/products/GreenButtonDown.png",
      },
    ],
  },
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = products[slug];

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Product not found
      </div>
    );
  }

  return <ProductDetails
    product={{
      ...product,
      slug,
    }}
  />;
}