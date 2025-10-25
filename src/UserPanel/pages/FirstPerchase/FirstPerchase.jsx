import { Header } from "./Header";
import { ProductCard } from "./ProductCard";
// import product1 from "@/assets/product-1.jpg";
// import product2 from "@/assets/product-2.jpg";
// import product3 from "@/assets/product-3.jpg";
// import product4 from "@/assets/product-4.jpg";
// import product5 from "@/assets/product-5.jpg";
// import product6 from "@/assets/product-6.jpg";

const products = [
  {
    id: "10028",
    name: "LAXI SOFT",
    brand: "B-LIFE",
    price: 250,
    // image: product1,
    categories: ["HEALTH CARE", "LIVER SPECIAL"],
    points: 156,
  },
  {
    id: "10015",
    name: "CALCIMO LIFE",
    brand: "B-LIFE",
    price: 275,
    // image: product2,
    categories: ["JOINTS CARE", "JOINTS SPECIAL"],
    points: 171,
  },
  {
    id: "10019",
    name: "MOODS LIFE",
    brand: "B-LIFE",
    price: 700,
    // image: product3,
    categories: ["MENS CARE", "MENS SEX HEALTH"],
    points: 466,
  },
  {
    id: "10054",
    name: "NEURO PUDDING",
    brand: "B-LIFE",
    price: 1350,
    // image: product4,
    categories: ["HEALTH CARE", "FOOD SUPPLIMENT"],
    points: 796,
  },
  {
    id: "10013",
    name: "LEUCO LIFE SYP",
    brand: "B-LIFE",
    price: 250.01,
    // image: product5,
    categories: ["WOMENCARE", "WOMENS HEALTH"],
    points: 160,
  },
  {
    id: "10010",
    name: "MULTI VITAMIN SYRUP",
    brand: "B-LIFE",
    price: 125,
    // image: product6,
    categories: ["HEALTH CARE", "FOOD SUPPLIMENT"],
    points: 75,
  },
];

const FirstPerchase = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6">
        <div className="space-y-4">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default FirstPerchase;
