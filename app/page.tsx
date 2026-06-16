import Image from "next/image";
import designerImg from "./images/designer.jpeg";
import productA from "./images/a.jpg";
import productB from "./images/b.jpg";
import productC from "./images/c.jpg";
import productD from "./images/d.jpg";
import productE from "./images/e.jpg";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#tienda", label: "Tienda en Línea" },
  { href: "#disenadora", label: "Diseñadora" },
  { href: "#productos", label: "Productos" },
  { href: "#videos", label: "Videos" },
  { href: "#propuesta", label: "Propuesta" },
];

const products = [
  { src: productA, alt: "Producto A" },
  { src: productB, alt: "Producto B" },
  { src: productC, alt: "Producto C" },
  { src: productD, alt: "Producto D" },
  { src: productE, alt: "Producto E" },
];

export default function Home() {
  return (
    <>
      {/* Navegación fija */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-1 overflow-x-auto">
          <span className="font-semibold text-gray-900 mr-4 whitespace-nowrap text-sm">
            Andrea Nicole
          </span>
          <div className="flex gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-full text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="pt-14">
        {/* Sección Principal */}
        <section
          id="inicio"
          className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-rose-50 to-amber-50 px-6 text-center"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Andrea Nicole
            <br />
            <span className="text-rose-500">Ruiz Hernández</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-xl mb-8">
            Diseñadora con pasión por crear productos únicos y de alta calidad.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <a
              href="#tienda"
              className="px-6 py-3 rounded-full bg-rose-500 text-white font-medium hover:bg-rose-600 transition-colors"
            >
              Ver Tienda
            </a>
            <a
              href="#propuesta"
              className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
            >
              Ver Propuesta
            </a>
          </div>
        </section>

        {/* Sección 1: Tienda en Línea */}
        <section
          id="tienda"
          className="py-24 px-6 bg-white"
        >
          <div className="max-w-5xl mx-auto text-center">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-widest">
              Sección 1
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">
              Tienda en Línea
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto mb-12">
              Descubre nuestra colección de productos artesanales y de diseño
              exclusivo. Cada pieza es creada con cuidado y dedicación.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {["Colección Principal", "Edición Limitada", "Nuevos Llegados"].map(
                (cat) => (
                  <div
                    key={cat}
                    className="border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-rose-200 transition-colors">
                      <span className="text-rose-500 text-xl">🛍</span>
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-2">{cat}</h3>
                    <p className="text-sm text-gray-500">
                      Explora productos únicos disponibles para pedido.
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* Sección 2: Diseñadora */}
        <section
          id="disenadora"
          className="py-24 px-6 bg-gray-50"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-rose-500 font-semibold text-sm uppercase tracking-widest">
                Sección 2
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mt-2">
                La Diseñadora
              </h2>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-shrink-0">
                <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-white shadow-xl">
                  <Image
                    src={designerImg}
                    alt="Andrea Nicole Ruiz Hernández"
                    fill
                    className="object-cover"
                    placeholder="blur"
                  />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  Andrea Nicole Ruiz Hernández
                </h3>
                <p className="text-rose-500 font-medium mb-4">Diseñadora</p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Apasionada por el diseño y la creación de piezas únicas que
                  combinan estética y funcionalidad. Cada proyecto es una
                  oportunidad para contar una historia a través del arte y el
                  diseño.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Con años de experiencia en el ramo, Andrea Nicole ha
                  desarrollado un estilo propio que se refleja en cada una de
                  sus creaciones, distinguiéndose por la calidad y atención al
                  detalle.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 3: Fotos de Productos */}
        <section
          id="productos"
          className="py-24 px-6 bg-white"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-rose-500 font-semibold text-sm uppercase tracking-widest">
                Sección 3
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mt-2">
                Fotos de Productos
              </h2>
              <p className="text-gray-500 mt-3">
                Una muestra de nuestras creaciones más recientes.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((product, i) => (
                <div
                  key={i}
                  className="relative aspect-square rounded-2xl overflow-hidden group shadow-sm"
                >
                  <Image
                    src={product.src}
                    alt={product.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    placeholder="blur"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sección 4: Videos */}
        <section
          id="videos"
          className="py-24 px-6 bg-gray-50"
        >
          <div className="max-w-5xl mx-auto text-center">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-widest">
              Sección 4
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">
              Videos — Procesos y Procedimientos
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto mb-12">
              Conoce el proceso creativo detrás de cada producto. Próximamente
              más contenido.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {["Proceso de Diseño", "Elaboración del Producto"].map((title) => (
                <div
                  key={title}
                  className="bg-white border border-gray-200 rounded-2xl aspect-video flex flex-col items-center justify-center gap-3 shadow-sm"
                >
                  <div className="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center">
                    <span className="text-rose-500 text-2xl">▶</span>
                  </div>
                  <p className="text-sm font-medium text-gray-600">{title}</p>
                  <span className="text-xs text-gray-400">Próximamente</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sección 5: Propuesta */}
        <section
          id="propuesta"
          className="py-24 px-6 bg-gradient-to-br from-rose-50 to-amber-50"
        >
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-widest">
              Sección 5
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">
              Propuesta
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Ofrecemos diseños personalizados adaptados a tus necesidades y
              estilo. Desde piezas únicas hasta colecciones completas, trabajamos
              contigo para hacer realidad tu visión.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 text-left">
              {[
                {
                  title: "Personalización",
                  desc: "Cada pieza se diseña de acuerdo a tus preferencias y requerimientos.",
                },
                {
                  title: "Calidad",
                  desc: "Materiales de primera calidad seleccionados cuidadosamente.",
                },
                {
                  title: "Entrega",
                  desc: "Tiempos de entrega claros y seguimiento puntual de tu pedido.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-white"
                >
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
            <a
              href="mailto:contacto@example.com"
              className="inline-block px-8 py-4 rounded-full bg-rose-500 text-white font-semibold hover:bg-rose-600 transition-colors text-lg"
            >
              Contáctanos
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-6 bg-gray-900 text-center text-gray-400 text-sm">
          <p>
            © 2026 Andrea Nicole Ruiz Hernández — Todos los derechos reservados.
          </p>
        </footer>
      </div>
    </>
  );
}
