import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ProductGrid />
    </div>
  );
}
