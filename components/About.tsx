export default function About() {
  return (
    <section id="om-oss" className="container mt-16 md:mt-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="card">
          <h2 className="text-3xl md:text-4xl font-bold">Om oss</h2>
          <p className="mt-3 text-slate-300">
            Piteå Bygg & Entreprenad är ett engagerat team med lång erfarenhet av bygg i Norrbotten.
            Vi tror på raka besked, schyssta villkor och hållbara lösningar som håller över tid.
          </p>
          <ul className="mt-4 list-disc list-inside text-slate-300 space-y-1">
            <li>Auktoriserade hantverkare</li>
            <li>Fackmannamässigt utförande</li>
            <li>ROT-handling och offert på 24h</li>
          </ul>
        </div>
        <div className="card">
          <h3 className="text-xl font-semibold">Våra värderingar</h3>
          <p className="mt-2 text-slate-300">
            Trygghet, kvalitet och transparens. Vi håller det vi lovar och lämnar arbetsplatsen snyggare än vi fann den.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-white/5 p-4">
              <div className="text-3xl font-extrabold">10+</div>
              <div className="text-sm text-slate-400">År i branschen</div>
            </div>
            <div className="rounded-2xl bg-white/5 p-4">
              <div className="text-3xl font-extrabold">150+</div>
              <div className="text-sm text-slate-400">Projekt</div>
            </div>
            <div className="rounded-2xl bg-white/5 p-4">
              <div className="text-3xl font-extrabold">4.9</div>
              <div className="text-sm text-slate-400">Kundbetyg</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
