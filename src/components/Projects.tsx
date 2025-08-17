const items = [
  {
    t: "Nutribif — Chihuahua",
    d: "82 módulos Canadian Solar con microinversores Hoymiles. Ahorro hasta 70%.",
    img: "https://images.unsplash.com/photo-1558443957-3c1b497c8d1d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    t: "Hotel Coppel Canyon — Chihuahua",
    d: "Sistema fotovoltaico de autoconsumo para suites y áreas comunes.",
    img: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    t: "Planta Ford — Chihuahua",
    d: "Climatización y mantenimiento HVAC. Continuidad operativa y ahorro.",
    img: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    t: "Residencial — Aldama",
    d: "Minisplits Inverter A+++ · 3 × 1.5 TR · Confort y eficiencia.",
    img: "https://images.unsplash.com/photo-1596130181851-cd6b0b2bbd63?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-extrabold text-center text-primary">Proyectos</h3>
        <div className="mx-auto w-16 h-1 bg-accent mt-3 mb-10" />
        <div className="grid md:grid-cols-2 gap-8">
          {items.map((p, i) => (
            <figure key={i} className="rounded-2xl overflow-hidden border bg-white">
              <img src={p.img} alt={p.t} className="h-72 w-full object-cover" />
              <figcaption className="p-5">
                <h4 className="font-semibold">{p.t}</h4>
                <p className="text-sm text-slate-600">{p.d}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
