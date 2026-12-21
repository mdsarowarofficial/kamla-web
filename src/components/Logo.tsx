import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo${light ? " logo--light" : ""}`} aria-label="KAMLA home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/Kamla.jpg" alt="" width={40} height={40} className="logo__img" />
      <b>KAMLA</b>
    </Link>
  );
}
