import Image from "next/image";

const photos = ["/img/photo-33.webp", "/img/photo-34.webp", "/img/photo-35.webp", "/img/how-it-works.webp", "/img/side-area-img.webp"];

// Carrusel continuo de imágenes (CSS puro, se pausa al pasar el ratón).
export default function Gallery() {
  const row = [...photos, ...photos];
  return (
    <div className="group overflow-hidden py-2" aria-hidden="true">
      <div className="flex w-max gap-4 [animation:marquee_45s_linear_infinite] group-hover:[animation-play-state:paused]">
        {row.map((src, i) => (
          <div key={i} className="relative h-56 w-96 shrink-0 overflow-hidden sm:h-72 sm:w-[30rem]">
            <Image src={src} alt="" fill sizes="480px" className="object-cover grayscale transition duration-700 hover:scale-105 hover:grayscale-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
