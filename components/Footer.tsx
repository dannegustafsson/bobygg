export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="container py-10 text-sm text-slate-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="font-bold">Piteå Bygg & Entreprenad</div>
          <div>Norra Strandgatan 1, 941 31 Piteå</div>
          <div>Org.nr 559999-9999</div>
        </div>
        <div>
          <a href="tel:+4691100000" className="link">0911-00 00 00</a> •{" "}
          <a href="mailto:info@piteabygg.se" className="link">info@piteabygg.se</a>
        </div>
        <div className="text-slate-400">&copy; {new Date().getFullYear()} Piteå Bygg</div>
      </div>
    </footer>
  );
}
