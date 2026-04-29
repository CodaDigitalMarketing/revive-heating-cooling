"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";

type Category = "All" | "Residential" | "Commercial";

interface Project {
  src: string;
  alt: string;
  title: string;
  category: "Residential" | "Commercial";
}

const projects: Project[] = [
  {
    src: "/photo-1.jpg",
    alt: "Fujitsu outdoor condensing unit installation on brick building",
    title: "Fujitsu Condensing Unit Installation",
    category: "Residential",
  },
  {
    src: "/photo-2.jpg",
    alt: "Furnace and water heater system in basement",
    title: "Furnace & Water Heater System",
    category: "Residential",
  },
  {
    src: "/photo-3.jpg",
    alt: "HVAC system maintenance",
    title: "Full System Maintenance",
    category: "Residential",
  },
  {
    src: "/photo-4.jpg",
    alt: "Central AC condenser unit installation",
    title: "Central AC Condenser Install",
    category: "Residential",
  },
  {
    src: "/photo-5.jpg",
    alt: "Commercial HVAC service",
    title: "Commercial HVAC Service",
    category: "Commercial",
  },
  {
    src: "/photo-6.jpg",
    alt: "LG Multi V commercial rooftop unit",
    title: "LG Multi V Rooftop Unit",
    category: "Commercial",
  },
  {
    src: "/photo-7.jpg",
    alt: "Furnace internal components during service",
    title: "Furnace Service & Maintenance",
    category: "Residential",
  },
  {
    src: "/photo-8.jpg",
    alt: "Commercial ductwork installation in large space",
    title: "Commercial Ductwork Installation",
    category: "Commercial",
  },
  {
    src: "/photo-9.jpg",
    alt: "Furnace heat exchanger inspection",
    title: "Heat Exchanger Inspection",
    category: "Residential",
  },
  {
    src: "/photo-10.jpg",
    alt: "Fujitsu mini-split indoor unit installed in living room",
    title: "Mini-Split Indoor Unit Install",
    category: "Residential",
  },
];

const categories: Category[] = ["All", "Residential", "Commercial"];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
              Our Work
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
              Project Portfolio
            </h1>
            <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
              Breathe easy with our HVAC solutions gallery. Every project
              reflects our commitment to quality craftsmanship across
              Pittsburgh and the surrounding counties.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <ScrollReveal>
            <div className="flex flex-wrap gap-2 justify-center mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-500 cursor-pointer ${
                    activeCategory === cat
                      ? "bg-primary text-white shadow-md shadow-primary/20"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:shadow-slate-900/10 transition-shadow duration-500"
                  onClick={() => setSelectedImage(i)}
                >
                  <div className="aspect-[4/3] relative">
                    <Image
                      src={project.src}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <p className="text-xs font-semibold text-accent uppercase tracking-wider">
                        {project.category}
                      </p>
                      <h3 className="text-lg font-bold text-white mt-1">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="mt-16 text-center text-slate-500">
              No projects found for this category.
            </p>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full max-h-[80vh]"
            >
              <Image
                src={filtered[selectedImage].src}
                alt={filtered[selectedImage].alt}
                width={1200}
                height={800}
                className="w-full h-auto object-contain rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                <p className="text-xs font-semibold text-accent uppercase tracking-wider">
                  {filtered[selectedImage].category}
                </p>
                <h3 className="text-xl font-bold text-white mt-1">
                  {filtered[selectedImage].title}
                </h3>
              </div>
              <button
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-300 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(null);
                }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-slate-900">
              Ready to Start Your Project?
            </h2>
            <p className="mt-4 text-slate-600 max-w-xl mx-auto">
              Let us bring the same quality and care to your home. Contact us
              for a free consultation.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary">
                Get a Free Estimate
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
