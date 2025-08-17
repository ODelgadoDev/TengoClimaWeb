export default function Hero() {
  return (
    <section 
      className="h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1597000947835-31d71f2e0a53?ixlib=rb-4.0.3&auto=format&fit=crop&w=1650&q=80')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 text-center text-white px-4">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Climatización y Energía Solar para tu Hogar y Negocio
        </h2>
        <p className="text-xl md:text-2xl mb-6">
          Más de 40 años de experiencia en Chihuahua y alrededores
        </p>
        <a 
          href="#contact"
          className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-yellow-500"
        >
          Contáctanos
        </a>
      </div>
    </section>
  );
}
