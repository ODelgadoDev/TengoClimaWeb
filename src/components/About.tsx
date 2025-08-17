export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h3 className="text-3xl font-extrabold text-primary">Nosotros</h3>
          <div className="w-16 h-1 bg-accent mt-3 mb-6" />
          <p className="text-slate-700 leading-relaxed">
            En TENGOCLIMA ayudamos a hogares y negocios a lograr <b>ahorro, confort y seguridad</b>
            con soluciones de climatización y energía solar. Más de 40 años de experiencia en Chihuahua
            y alrededores, con atención honesta y garantía en equipos e instalación.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden shadow">
          <img
            src="https://images.unsplash.com/photo-1541976076758-347942db1974?q=80&w=1400&auto=format&fit=crop"
            alt="Equipo técnico trabajando"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="mt-10 bg-accent">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div><div className="text-3xl font-extrabold">40+</div><div>Años de experiencia</div></div>
          <div><div className="text-3xl font-extrabold">500+</div><div>Proyectos</div></div>
          <div><div className="text-3xl font-extrabold">1000+</div><div>Clientes atendidos</div></div>
          <div><div className="text-3xl font-extrabold">70%</div><div>Ahorro máximo logrado</div></div>
        </div>
      </div>
    </section>
  );
}
