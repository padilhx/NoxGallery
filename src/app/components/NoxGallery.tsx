import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Instagram, Twitter, Github } from 'lucide-react';
import { useRef } from 'react';

const featuredArtists = [
  {
    id: 1,
    name: 'Sofia Lasheva',
    specialty: 'Retratos Digitais',
    image:
      'https://images.unsplash.com/photo-1765571313178-a4d56002aff0?w=800&q=80',
    works: 127,
  },
  {
    id: 2,
    name: 'Shahin Khalaji',
    specialty: 'Arte Contemporânea',
    image:
      'https://images.unsplash.com/photo-1635324456433-17d1f50d9fb8?w=800&q=80',
    works: 94,
  },
  {
    id: 3,
    name: 'Mesut Yalçın',
    specialty: 'Formas Abstratas',
    image:
      'https://images.unsplash.com/photo-1776797419798-c2ca14cb9b24?w=800&q=80',
    works: 156,
  },
  {
    id: 4,
    name: 'Karsten Winegeart',
    specialty: 'Teoria das Cores',
    image:
      'https://images.unsplash.com/photo-1761882738571-6cf4f77f9b65?w=800&q=80',
    works: 203,
  },
];

const galleryWorks = [
  {
    id: 1,
    title: 'Sonhos Cromáticos',
    artist: 'Kseniia Peshekhonova',
    image:
      'https://images.unsplash.com/photo-1713188090500-a4fb0d2cf309?w=1200&q=80',
  },
  {
    id: 2,
    title: 'Movimento Fluido',
    artist: 'Logan Voss',
    image:
      'https://images.unsplash.com/photo-1763931504138-3b9fb539f737?w=1200&q=80',
  },
  {
    id: 3,
    title: 'Padrões Digitais',
    artist: 'Nenad Novaković',
    image:
      'https://images.unsplash.com/photo-1656427833582-b276ee575f16?w=1200&q=80',
  },
  {
    id: 4,
    title: 'Sinfonia de Pixels',
    artist: 'Logan Voss',
    image:
      'https://images.unsplash.com/photo-1774998861294-c97b36cfee3a?w=1200&q=80',
  },
  {
    id: 5,
    title: 'Ondas Abstratas',
    artist: 'Nenad Novaković',
    image:
      'https://images.unsplash.com/photo-1641160858304-6aded85fa2c4?w=1200&q=80',
  },
  {
    id: 6,
    title: 'Fluxo de Cores',
    artist: 'Logan Voss',
    image:
      'https://images.unsplash.com/photo-1764345933933-bd14461f9f7b?w=1200&q=80',
  },
];

export function NoxGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  return (
    <div ref={containerRef} className="bg-black text-white overflow-x-hidden">
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex items-center justify-between backdrop-blur-sm bg-black/30">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl font-light tracking-widest"
        >
          NOX
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-12"
        >
          <a
            href="#artists"
            className="text-sm tracking-wide hover:text-gray-400 transition-colors"
          >
            Artistas
          </a>
          <a
            href="#gallery"
            className="text-sm tracking-wide hover:text-gray-400 transition-colors"
          >
            Galeria
          </a>
          <a
            href="#about"
            className="text-sm tracking-wide hover:text-gray-400 transition-colors"
          >
            Sobre
          </a>
        </motion.div>
      </nav>

      <motion.section
        style={{ opacity, scale }}
        className="min-h-screen flex items-center justify-center relative px-8"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10" />
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1763931504138-3b9fb539f737?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h1 className="text-7xl md:text-9xl font-extralight mb-8 tracking-tight leading-none">
              Onde Arte
              <br />
              <span className="italic font-light">Encontra o Digital</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-400 mb-12 font-light tracking-wide max-w-2xl mx-auto"
          >
            Descubra artistas extraordinários redefinindo os limites da
            criatividade digital
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="group px-8 py-4 bg-white text-black font-light tracking-wider hover:bg-gray-200 transition-all inline-flex items-center space-x-3"
          >
            <span>Explorar Galeria</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="flex flex-col items-center space-y-2">
            <span className="text-xs tracking-widest text-gray-500">ROLE</span>
            <div className="w-px h-16 bg-gradient-to-b from-gray-500 to-transparent" />
          </div>
        </motion.div>
      </motion.section>

      <section className="py-32 px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-6xl md:text-7xl font-extralight mb-6 tracking-tight">
              Obra em Destaque
            </h2>
            <p className="text-gray-500 text-lg font-light tracking-wide">
              Excelência curada
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative group cursor-pointer"
          >
            <div className="relative overflow-hidden aspect-[16/9]">
              <img
                src="https://images.unsplash.com/photo-1713188090500-a4fb0d2cf309?w=1920&q=80"
                alt="Featured artwork"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            </div>

            <div className="absolute bottom-12 left-12 z-10">
              <h3 className="text-4xl font-light mb-2 tracking-wide">
                Sinfonia Cromática
              </h3>
              <p className="text-gray-400 tracking-wide">
                por Kseniia Peshekhonova
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="artists" className="py-32 px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-6xl md:text-7xl font-extralight mb-6 tracking-tight">
              Artistas em Destaque
            </h2>
            <p className="text-gray-500 text-lg font-light tracking-wide">
              Visionários moldando o cenário digital
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredArtists.map((artist, index) => (
              <motion.div
                key={artist.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[3/4] mb-6">
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-700" />
                </div>
                <h3 className="text-2xl font-light mb-2 tracking-wide">
                  {artist.name}
                </h3>
                <p className="text-gray-500 mb-2 tracking-wide">
                  {artist.specialty}
                </p>
                <p className="text-sm text-gray-600">{artist.works} obras</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="py-32 px-8">
        <div className="max-w-7xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-7xl font-extralight mb-6 tracking-tight">
              Últimas Obras
            </h2>
            <p className="text-gray-500 text-lg font-light tracking-wide">
              Novas perspectivas diariamente
            </p>
          </motion.div>
        </div>

        <div className="overflow-x-auto pb-8">
          <div className="flex space-x-6 px-8">
            {galleryWorks.map((work, index) => (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex-shrink-0 w-80 md:w-96 group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-square mb-4">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-700" />
                </div>
                <h3 className="text-xl font-light mb-1 tracking-wide">
                  {work.title}
                </h3>
                <p className="text-gray-500 tracking-wide">{work.artist}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-8 bg-zinc-950">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-extralight mb-8 tracking-tight leading-tight">
              Junte-se a uma comunidade de
              <br />
              <span className="italic">criadores digitais</span>
            </h2>
            <p className="text-gray-500 text-lg mb-12 font-light tracking-wide max-w-2xl mx-auto">
              Mostre seu trabalho para milhares de colecionadores e entusiastas
              em todo o mundo
            </p>
            <button className="px-10 py-5 bg-white text-black font-light tracking-wider hover:bg-gray-200 transition-all">
              Comece Sua Jornada
            </button>
          </motion.div>
        </div>
      </section>

      <footer className="py-20 px-8 border-t border-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-light tracking-widest mb-6">NOX</h3>
              <p className="text-gray-600 text-sm leading-relaxed tracking-wide">
                Uma galeria digital celebrando a interseção entre arte e
                tecnologia
              </p>
            </div>
            <div>
              <h4 className="text-sm tracking-widest mb-6 text-gray-500">
                EXPLORAR
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-white transition-colors tracking-wide"
                  >
                    Artistas
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-white transition-colors tracking-wide"
                  >
                    Galeria
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-white transition-colors tracking-wide"
                  >
                    Coleções
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-white transition-colors tracking-wide"
                  >
                    Sobre
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm tracking-widest mb-6 text-gray-500">
                CONECTAR
              </h4>
              <div className="flex space-x-6">
                <a
                  href="#"
                  className="text-gray-600 hover:text-white transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-white transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-white transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-900 text-center">
            <p className="text-gray-600 text-sm tracking-widest">
              © 2026 NOX Gallery. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
