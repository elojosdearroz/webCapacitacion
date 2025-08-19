import { Card } from "primereact/card";

export default function Body() {
  return (
    <div className="grid grid-cols-1 items-center md:grid-cols-2 gap-20">
      <div className="p-10">
        <h1 className="text-5xl font-extrabold text-black mb-6">
          El Voto es el Deber de Todo Ciudadano
        </h1>
        <p className="text-gray-800 text-lg leading-relaxed">
          La participación electoral es la base de nuestra democracia. Cada voto
          que emitimos es una expresión de nuestro compromiso con el futuro de
          la nación y una herramienta para construir una sociedad más justa,
          equitativa y soberana.
          <br />
          <br />
          El ejercicio de este derecho y deber cívico fortalece nuestras
          instituciones y garantiza que las decisiones que nos rigen reflejen la
          voluntad colectiva del pueblo boliviano.
          <br />
          <br />
          ¡Acude a las urnas y forma parte del destino de Bolivia! Tu voz, tu
          decisión y tu compromiso cívico son fundamentales para la construcción
          de la patria.
        </p>
      </div>

      <img
        src="https://www.swissinfo.ch/content/wp-content/uploads/sites/13/2017/12/bf594c10da9bd31aa4055adebbdb7eb7-image_doc-uu5un-data.jpg"
        alt="Image"
        className="w-full h-auto object-cover p-10"
      />
    </div>
  );
}
