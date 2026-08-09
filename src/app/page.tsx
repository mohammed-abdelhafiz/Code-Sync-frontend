import { Navbar } from "@/app/_components/Navbar";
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
