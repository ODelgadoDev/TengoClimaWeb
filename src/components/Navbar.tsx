export default function Navbar() {
  return (
    <nav className="fixed w-full bg-blue-900 text-white px-8 py-4 flex justify-between items-center shadow-lg z-50">
      <h1 className="text-2xl font-bold text-yellow-400">TENGOCLIMA</h1>
      <ul className="flex gap-6">
        <li><a href="#services" className="hover:text-yellow-400">Servicios</a></li>
        <li><a href="#about" className="hover:text-yellow-400">Nosotros</a></li>
        <li><a href="#projects" className="hover:text-yellow-400">Proyectos</a></li>
        <li><a href="#clients" className="hover:text-yellow-400">Clientes</a></li>
        <li><a href="#contact" className="hover:text-yellow-400">Contacto</a></li>
      </ul>
    </nav>
  );
}
