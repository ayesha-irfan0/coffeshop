import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-amber-800 text-white px-6 py-4 flex justify-between">
      <h1 className="font-bold text-xl">Bean & Brew</h1>
      <nav className="space-x-6">
        <Link href="/">Home</Link>
        <Link href="/menu">Menu</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
}
