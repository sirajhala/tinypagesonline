import Image from "next/image";

/** A real app screenshot in a simple rounded phone frame. */
export function Phone({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[28px] bg-card p-2 shadow-phone ring-1 ring-ink/10 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={720}
        height={1560}
        priority={priority}
        sizes="(min-width: 1024px) 300px, 70vw"
        className="h-auto w-full rounded-[22px]"
      />
    </div>
  );
}
