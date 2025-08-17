const services = [
  { title: "Climatización", img: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7", desc: "Instalación y mantenimiento de sistemas de aire acondicionado." },
  { title: "Energía Solar", img: "https://images.unsplash.com/photo-1509395176047-4a66953fd231", desc: "Soluciones solares con paneles y microinversores." },
  { title: "Mantenimiento", img: "https://images.unsplash.com/photo-1581092919534-09dcb3d0f89b", desc: "Servicios de reparación y cuidado preventivo." },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-100 text-center">
      <h3 className="text-3xl font-bold mb-12 text-blue-900">Nuestros Servicios</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
        {services.map((s, i) => (
          <div key={i} className="bg-white rounded-xl shadow-lg p-6">
            <img src={s.img} alt={s.title} className="rounded-lg h-40 w-full object-cover mb-4" />
            <h4 className="text-xl font-semibold text-yellow-500">{s.title}</h4>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
