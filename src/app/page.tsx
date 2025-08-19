"use client";
import Body from "@/components/body";
import Capacitaciones from "@/components/capacitacion";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      
      <div id="inicio">
        <Hero />
      </div>

      <div className="container flex items-center mx-auto px-20 py-8 h-[80vh] bg-gray-100 my-20">
        <Body />
      </div>

      <div id="capacitaciones" className="container mx-auto px-4 py-8">
        <Capacitaciones />
      </div>

      <footer>
        <div className="bg-gray-100 p-4 text-center">
          <p className="text-sm text-gray-600">© 2025 ISI UNIVALLE.</p>
        </div>
      </footer>
    </>
  );
}
