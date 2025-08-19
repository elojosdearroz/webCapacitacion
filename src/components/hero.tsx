import React from "react";
import { Image } from "primereact/image";
import { Card } from "primereact/card";

export default function Hero() {
  return (
    <div className="relative h-screen w-full flex flex-col justify-center items-center text-white overflow-hidden">
      <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/videoBandera.mp4" type="video/mp4" />
      </video>
      <div className="z-1">
        <h1 className="text-5xl md:text-6xl font-bold text-center mb-4">
          Actúa por la Democracia: Capacitación y Servicio Electoral
        </h1>
        <p className="text-xl md:text-2xl text-center max-w-xl">
          "Por una elección transparente y justa"
        </p>
      </div>
    </div>
  );
}
