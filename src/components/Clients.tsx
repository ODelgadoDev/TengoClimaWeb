const brands = ["Daikin","York","Trane","LG","Midea","Carrier","Canadian Solar","Hoymiles"];

export default function Clients() {
  return (
    <section id="clients" className="py-14">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h3 className="text-2xl font-extrabold text-primary">Clientes y Marcas</h3>
        <div className="mx-auto w-16 h-1 bg-accent mt-3 mb-8" />
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-80">
          {brands.map((b, i) => (
            <span key={i} className="font-semibold">{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
