import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white shadow">
      <nav className="container mx-auto flex gap-6 p-4">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <a href="/about" className="hover:text-blue-600">About</a>
        <a href="/contact" className="hover:text-blue-600">Contact</a>
      </nav>
    </header>
  );
}
