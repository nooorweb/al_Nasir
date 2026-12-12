import { useState } from "react";
import Image from "next/image";

export default function CourseImage({ course, className = "", width = 600, height = 400, banner = false }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const uploaded = course.image_url && course.image_url !== failedUrl;
  if (banner && !uploaded) return null;
  return <Image
    unoptimized={!!uploaded}
    src={uploaded ? course.image_url : "/images/al-nasr-logo.png"}
    alt={uploaded ? course.name : "Al-Nasr English Language Academy"}
    width={width}
    height={height}
    loading="lazy"
    onError={() => setFailedUrl(course.image_url)}
    className={banner ? `absolute inset-0 h-full w-full object-cover ${className}` : `aspect-[3/2] w-full rounded-lg bg-[#f5f3ed] ${uploaded ? "object-cover" : "object-contain p-8"} ${className}`}
  />;
}
