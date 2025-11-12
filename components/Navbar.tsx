import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="font-extrabold tracking-tight text-xl">
          Piteå<span className="text-brand">Bygg</span>
        </Link>
        <nav className="hidden md:flex gap-6 text-sm text-slate-200">
          <a href="#tjanster" className="hover:text-white">Tjänster</a>
          <a href="#projekt" className="hover:text-white">Projekt</a>
          <a href="#om-oss" className="hover:text-white">Om oss</a>
          <a href="#kontakt" className="hover:text-white">Kontakt</a>
        </nav>
        <a href="#kontakt" className="btn">Få offert</a>
      </div>
    </header>
  );
}
