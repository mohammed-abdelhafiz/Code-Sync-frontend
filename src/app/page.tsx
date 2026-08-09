import { Navbar } from "@/components/Navbar";
import { Hero } from "./_components/Hero";
import { Features } from "./_components/Features";

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
    </div>
  );
}
