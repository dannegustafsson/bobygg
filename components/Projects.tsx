type Project = { title: string; img: string; type: string; };
const items: Project[] = [
  { title: "Villa Bergsvik", img: "/project-1.svg", type: "Nybyggnation" },
  { title: "Kv. Skepparen", img: "/project-2.svg", type: "Totalentreprenad" },
  { title: "Fasaderenovering Centrum", img: "/project-3.svg", type: "Renovering" },
];

export default function Projects() {
  return (
    <section id="projekt" className="container mt-16 md:mt-24">
      <h2 className="text-3xl md:text-4xl font-bold">Utvalda projekt</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {items.map(p => (
          <div key={p.title} className="card">
            <img src={p.img} alt={p.title} className="rounded-xl w-full h-40 object-cover bg-white/5" />
            <div className="mt-4 flex items-center justify-between">
              <div>
                <div className="text-sm uppercase tracking-wide text-brand">{p.type}</div>
                <div className="font-semibold">{p.title}</div>
              </div>
              <a className="link" href="#kontakt">Läs mer</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
