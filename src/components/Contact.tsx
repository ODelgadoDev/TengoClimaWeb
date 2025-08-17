export default function Contact() {
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("¡Gracias! En breve te contactamos.");
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-extrabold text-center text-primary">Contacto</h3>
        <div className="mx-auto w-16 h-1 bg-accent mt-3 mb-10" />

        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl overflow-hidden border">
            <iframe
              src="https://www.google.com/maps?q=Oaxaca%2027%20Col.%20Industrial%20Chihuahua&output=embed"
              className="w-full h-80" loading="lazy" title="Mapa TENGOCLIMA"
            />
            <div className="p-4 text-sm">
              <p className="font-semibold">Oficina principal</p>
              <p>Oaxaca 27, Col. Industrial, Chihuahua, Chih.</p>
              <p className="mt-2">📞 <a href="tel:+526144276293" className="text-blue-700 font-semibold">+52 614 427 6293</a></p>
              <p>📧 <a href="mailto:tengoclima@gmail.com" className="text-blue-700 font-semibold">tengoclima@gmail.com</a></p>
              <p className="mt-1">🕒 L–V 9:00–18:00</p>
            </div>
          </div>

          <form onSubmit={submit} className="rounded-2xl border p-6 bg-gray-50 grid gap-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input className="border rounded-lg px-3 py-2" placeholder="Nombre" required />
              <input className="border rounded-lg px-3 py-2" placeholder="Teléfono" />
            </div>
            <input className="border rounded-lg px-3 py-2" placeholder="Email" type="email" required />
            <select className="border rounded-lg px-3 py-2" defaultValue="">
              <option value="" disabled>Tipo de servicio</option>
              <option>Climatización</option>
              <option>Energía solar</option>
              <option>Mantenimiento</option>
              <option>Otro</option>
            </select>
            <textarea className="border rounded-lg px-3 py-2" rows={4} placeholder="Cuéntanos tu proyecto..." />
            <button type="submit" className="justify-self-start px-5 py-2 rounded-xl bg-blue-700 text-white font-semibold hover:bg-blue-800">
              Enviar solicitud
            </button>
            <p className="text-xs text-slate-500">Al enviar aceptas nuestro aviso de privacidad.</p>
          </form>
        </div>
      </div>

      {/* WhatsApp flotante */}
      <a
        href="https://wa.me/526144276293"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 px-4 py-3 rounded-full bg-green-500 text-white font-semibold shadow-lg hover:brightness-110"
      >
        WhatsApp
      </a>
    </section>
  );
}
