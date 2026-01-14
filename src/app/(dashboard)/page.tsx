import Navbar from "@/components/shared/Navbar";
import Hero from "@/components/shared/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main className="pt-24">
        <Hero />
      </main>
    </div>
  );
}
