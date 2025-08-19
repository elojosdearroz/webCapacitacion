import React from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";

export default function Capacitaciones() {
  const transition =
    "transition-transform duration-700 ease-in-out hover:scale-105";

  const header = (
    <img
      alt="Card"
      src="https://primefaces.org/cdn/primereact/images/usercard.png"
    />
  );

  // Función para crear el footer con enlace dinámico
  const createFooter = (url) => (
    <Button
      label="Ir"
      icon="pi pi-chevron-right"
      onClick={() => window.open(url, "_blank")} // abre en nueva pestaña
    />
  );

  return (
    <>
      <div className="flex justify-center mb-20">
        <span className="text-5xl md:text-4xl font-bold border-b-6 border-blue-800 inline-block">
          Capacítate
        </span>
      </div>

      <div className="card flex justify-content-center gap-10">
        <Card
          title="Capacitación: Jurado Electoral"
          footer={createFooter("/pdf/instructivoJurado.pdf")}
          header={header}
          className={transition}
        >
          <p className="m-0">
            Aprende lo básico para comenzar tu camino en la capacitación.
          </p>
        </Card>

        <Card
          title="Capacitación: Veedor Electoral"
          footer={createFooter("/pdf/instructivoVeedor.pdf")}
          header={header}
          className={transition}
        >
          <p className="m-0">
            Da un paso más con contenido avanzado y práctico.
          </p>
        </Card>

        {/* <Card
          title="Curso 3"
          subTitle="Especialización"
          footer={createFooter("")}
          header={header}
          className={transition}
        >
          <p className="m-0">
            Conviértete en experto y adquiere habilidades de nivel profesional.
          </p>
        </Card> */}
      </div>
    </>
  );
}
