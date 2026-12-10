import Link from "next/link";

/** Main logo: the "Zambia Moves You" mark next to the Tour Zambia name. */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Tour Zambia home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/zambia-moves-you-128.png" alt="Zambia Moves You" width={47} height={48} className="h-12 w-auto" />
      <span className="h-8 w-px bg-gray-200" aria-hidden />
      <span className="text-lg font-extrabold tracking-tight">
        <span className="text-brand-green">Tour</span> <span className="text-brand-orange">Zambia</span>
      </span>
    </Link>
  );
}
