import Image from "next/image";

const photos = [
  { src: "/images/academy-classroom.webp", caption: "English classes at Al-Nasr", width: 900, height: 1200 },
  { src: "/images/speaking-practice.webp", caption: "Classroom speaking practice", width: 900, height: 1200 },
  { src: "/images/student-learning.webp", caption: "Students learning together", width: 900, height: 1200 },
  { src: "/images/academy-activities.webp", caption: "Academy activities with students", width: 900, height: 1200 },
];

export default function AcademyGallery() {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {photos.map((photo) => <figure key={photo.src} className="theme-card overflow-hidden">
        <Image src={photo.src} alt={photo.caption} width={photo.width} height={photo.height} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[3/4] w-full object-cover" />
        <figcaption className="p-4 text-sm leading-relaxed text-navy">{photo.caption}</figcaption>
      </figure>)}
    </div>
  );
}
