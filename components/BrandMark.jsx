import Image from "next/image";
import { site } from "../data/site";

export default function BrandMark({ className = "h-16 w-24", priority = false }) {
  return (
    <Image
      src="/images/al-nasr-logo.png"
      alt={site.name}
      width={1536}
      height={1024}
      sizes="(min-width: 1024px) 192px, 144px"
      priority={priority}
      className={`object-contain ${className}`}
    />
  );
}
