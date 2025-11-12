export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container pt-20 md:pt-28 pb-16 md:pb-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Hantverk med kvalitet i <span className="text-brand">Piteå</span>
          </h1>
          <p className="mt-4 text-lg text-slate-300">
            Vi hjälper företag och privatpersoner med nybyggnation, renovering och totalentreprenad i Norrbotten.
          </p>
          <div className="mt-8 flex gap-4">
            <a href="#kontakt" className="btn">Boka platsbesök</a>
            <a href="#tjanster" className="btn bg-white/10 hover:bg-white/20">Våra tjänster</a>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute -top-24 right-0 h-[500px] w-[500px] rounded-full bg-brand/30 blur-3xl" />
    </section>
  );
}
