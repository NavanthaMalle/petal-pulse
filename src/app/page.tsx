import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ProductGrid />
      <footer className="py-12 text-center text-emerald-900/40 font-playfair mt-20 border-t border-emerald-900/10">
        <p>&copy; {new Date().getFullYear()} Petal & Pulse. Defying gravity, delivering beauty.</p>
      </footer>
    </div>
  );
}
