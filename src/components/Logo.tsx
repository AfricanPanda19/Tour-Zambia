import Link from "next/link";

export function LogoMark({ size = 36 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/tour-zambia-mark.svg" width={size} height={size} alt="" />;
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Tour Zambia home">
      <LogoMark />
      <span className="text-lg font-extrabold tracking-tight">
        <span className="text-brand-green">Tour</span> <span className="text-brand-orange">Zambia</span>
      </span>
    </Link>
  );
}
