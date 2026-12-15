
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductClient, { type Product } from "./ProductClient";

const products: Product[] = [
  {
    id: 1,
    name: "Aston Men's Signature Look",
    category: "Men's Fashion",
    price: 85000,
    image: "/brand/2.JPG",
    description: "Discover men's fashion with confidence. Explore the Aston Signature Look, bringing distinctive style and fashion inspiration from Uganda to the world.",
  },
  {
    id: 2,
    name: "Dalton Classic Look",
    category: "Men's Fashion",
    price: 120000,
    image: "/brand/3.JPG",
    description: "Explore the Dalton Classic Look from Aston Fashions, a men's fashion collection celebrating timeless style and individuality.",
  },
  {
    id: 3,
    name: "Women's Creative Collection",
    category: "Women's Fashion",
    price: 95000,
    image: "/brand/4.JPG",
    description: "Discover the Women's Creative Collection by Aston Fashions, featuring fashion inspiration and distinctive looks for individual expression.",
  },
  {
    id: 4,
    name: "Aston Women's Style",
    category: "Women's Fashion",
    price: 110000,
    image: "/brand/8.JPG",
    description: "Explore Aston Women's Style, a fashion selection celebrating creativity, confidence and personal style.",
  },
  {
    id: 5,
    name: "Children's Everyday Style",
    category: "Children's Fashion",
    price: 65000,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500",
    description: "Discover children's fashion inspiration with Aston Fashions, bringing everyday style and creativity to younger generations.",
  },
  {
    id: 6,
    name: "Classic Sneakers",
    category: "Shoes",
    price: 120000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    description: "Explore classic sneaker style at Aston Fashions, with footwear inspiration for everyday fashion and personal expression.",
  },
  {
    id: 7,
    name: "Fashion Accessories",
    category: "Accessories",
    price: 45000,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500",
    description: "Discover fashion accessories from Aston Fashions and explore finishing touches for distinctive personal style.",
  },
  {
    id: 8,
    name: "Aston Modest Style",
    category: "Modest Wear",
    price: 90000,
    image: "/brand/8.JPG",
    description: "Explore modest fashion inspiration with Aston Fashions, celebrating individuality, creativity and personal expression.",
  },
  {
    id: 9,
    name: "Couples Fashion Inspiration",
    category: "Couples & Family",
    price: 150000,
    image: "/brand/1.JPG",
    description: "Discover couples and family fashion inspiration from Aston Fashions, bringing people together through style.",
  },
  {
    id: 10,
    name: "Aston Lifestyle Collection",
    category: "Lifestyle & Community",
    price: 85000,
    image: "/brand/58.JPG",
    description: "Explore the Aston Lifestyle Collection, celebrating fashion, creativity and community with a worldwide vision from Uganda.",
  },
];

type Props = {
  params: Promise<{ id: string }>;
};

function getProduct(id: string) {
  return products.find((product) => product.id === Number(id));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | Aston Fashions",
      robots: { index: false, follow: true },
    };
  }

  return {
    title: `${product.name} | ${product.category} | Aston Fashions Uganda`,
    description: product.description,
    alternates: {
      canonical: `/product/${product.id}`,
    },
    openGraph: {
      title: `${product.name} | Aston Fashions`,
      description: product.description,
      url: `https://aston-fashions.vercel.app/product/${product.id}`,
      siteName: "Aston Fashions",
      images: [
        {
          url: product.image,
          alt: product.name,
        },
      ],
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return <ProductClient product={product} />;
}
