"use client";

import Image from "next/image";
import Button from "@/components/Button";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  {
    id: "heating",
    title: "Heating Services",
    description:
      "Keep your home warm and efficient with our comprehensive heating solutions. Fully licensed and certified, we service all major brands and system types.",
    items: [
      "Furnace installation & replacement",
      "Boiler repair & maintenance",
      "Heat pump services",
      "Ductwork installation, repair & cleaning",
      "Thermostat installation & smart upgrades",
      "Emergency heating repair",
    ],
    image: "/photo-3.jpg",
  },
  {
    id: "cooling",
    title: "Cooling Services",
    description:
      "Stay cool and comfortable with expert air conditioning services tailored to your home or business.",
    items: [
      "Central AC installation & repair",
      "Ductless mini-split systems",
      "AC diagnostics & maintenance",
      "Refrigerant leak detection",
      "Smart thermostat integration",
      "Emergency AC repair",
    ],
    image: "/photo-4.jpg",
  },
  {
    id: "maintenance",
    title: "Preventive Maintenance",
    description:
      "Extend the life of your HVAC equipment and prevent costly breakdowns with our seasonal tune-ups and maintenance plans.",
    items: [
      "Full safety inspections",
      "Burner cleaning & heat exchanger inspection",
      "Filter replacement programs",
      "Blower motor & fan checks",
      "Gas pressure & connection testing",
      "System startup & shutdown testing",
    ],
    image: "/photo-5.jpg",
  },
  {
    id: "air-quality",
    title: "Indoor Air Quality",
    description:
      "We specialize in indoor air quality solutions designed to create a healthier, more comfortable environment for your home or business.",
    items: [
      "Indoor air quality testing",
      "Air purifier installation",
      "Humidifier & dehumidifier systems",
      "Ventilation system services",
      "Duct cleaning & sanitization",
      "Allergen & pollutant reduction",
    ],
    image: "/photo-6.jpg",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
              Our Services
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
              Quality Service, Year-Round Comfort
            </h1>
            <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
              Top-notch installations, repairs, and maintenance tailored to
              your needs. We provide services across Pittsburgh, surrounding
              counties, and cities.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          {services.map((service, i) => (
            <div
              key={service.id}
              id={service.id}
              className={`grid lg:grid-cols-2 gap-16 items-center ${
                i % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              <ScrollReveal direction={i % 2 === 0 ? "left" : "right"}>
                <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/10">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={600}
                      height={450}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal
                direction={i % 2 === 0 ? "right" : "left"}
                delay={0.1}
              >
                <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h2 className="text-3xl font-bold text-slate-900">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-slate-700"
                      >
                        <svg
                          className="w-5 h-5 text-accent flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Button href="/contact" variant="primary">
                      Request Service
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-slate-900">
              Not Sure What You Need?
            </h2>
            <p className="mt-4 text-slate-600 max-w-xl mx-auto">
              Our technicians will assess your system and recommend the best
              solution for your home. No obligation, no pressure.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="primary">
                Schedule a Consultation
              </Button>
              <Button href="tel:4123165823" variant="outline">
                Call (412) 316-5823
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
