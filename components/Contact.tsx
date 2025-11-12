"use client";

import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<string | null>(null);

  return (
    <section id="kontakt" className="container mt-16 md:mt-24 mb-20">
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">Kontakta oss</h2>
          <p className="mt-2 text-slate-300">Fyll i formuläret så återkommer vi med offert inom 24 timmar.</p>
          <div className="mt-6 card">
            <form
              action="https://formspree.io/f/xbldjqyk"
              method="POST"
              onSubmit={() => setStatus("Tack! Vi hör av oss inom kort.")}
              className="grid gap-4"
            >
              <input name="namn" required placeholder="Ditt namn" className="rounded-xl bg-white/5 px-4 py-3 outline-none border border-white/10" />
              <input name="epost" required type="email" placeholder="E-post" className="rounded-xl bg-white/5 px-4 py-3 outline-none border border-white/10" />
              <input name="telefon" placeholder="Telefon" className="rounded-xl bg-white/5 px-4 py-3 outline-none border border-white/10" />
              <textarea name="meddelande" required placeholder="Berätta kort om ditt projekt" rows={5} className="rounded-xl bg-white/5 px-4 py-3 outline-none border border-white/10" />
              <button className="btn w-fit" type="submit">Skicka</button>
              {status && <p className="text-green-400">{status}</p>}
            </form>
            <p className="text-xs text-slate-400 mt-3">
              Tips: Byt ut Formspree-länken mot er egen lösning eller Vercel serverless-funktion när ni vill.
            </p>
          </div>
        </div>
        <div className="card">
          <h3 className="text-xl font-semibold">Besök & kontakt</h3>
          <p className="mt-2 text-slate-300">
            Norra Strandgatan 1, 941 31 Piteå<br/>
            <a className="link" href="tel:+4691100000">0911-00 00 00</a><br/>
            <a className="link" href="mailto:info@piteabygg.se">info@piteabygg.se</a>
          </p>
          <iframe
            className="mt-4 w-full h-72 rounded-xl border border-white/10"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Pite%C3%A5&output=embed"
          />
        </div>
      </div>
    </section>
  );
}
