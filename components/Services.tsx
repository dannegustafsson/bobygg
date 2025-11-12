import { Hammer, Wrench, Home } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Nybyggnation",
    desc: "Från ritning till inflytt. Vi tar helhetsansvar och levererar enligt tidplan."
  },
  {
    icon: Hammer,
    title: "Renovering",
    desc: "Kök, badrum, tak och fasad — vi renoverar hållbart och med garanti."
  },
  {
    icon: Wrench,
    title: "Totalentreprenad",
    desc: "Vi samordnar alla yrkesgrupper och är din enda kontaktpunkt."
  },
];

export default function Services() {
  return (
    <section id="tjanster" className="container mt-12 md:mt-20">
      <h2 className="text-3xl md:text-4xl font-bold">Tjänster</h2>
      <p className="text-slate-300 mt-2 max-w-2xl">
        Vi är ett lokalt byggföretag i Piteå med fokus på kvalitet, säkerhet och nöjda kunder.
      </p>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {services.map((s) => (
          <div key={s.title} className="card">
            <s.icon className="h-8 w-8" aria-hidden="true" />
            <h3 className="mt-4 font-semibold text-xl">{s.title}</h3>
            <p className="mt-2 text-slate-300">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
