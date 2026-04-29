"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Button from "@/components/Button";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  {
    title: "Heating Systems",
    description:
      "Furnace, boiler, and heat pump installation, repair, and maintenance to keep your home warm and efficient all winter long.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    ),
  },
  {
    title: "Cooling Solutions",
    description:
      "Air conditioning installation, repair, and maintenance — from central AC systems to ductless mini-splits tailored to your needs.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v18m0-18l-3 3m3-3l3 3m-3 15l-3-3m3 3l3-3M3 12h18M3 12l3-3m-3 3l3 3m15-3l-3-3m3 3l-3 3" />
      </svg>
    ),
  },
  {
    title: "Indoor Air Quality",
    description:
      "Air purifiers, humidifiers, dehumidifiers, and ventilation solutions designed to create a healthier, more comfortable environment.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const reviews = [
  {
    name: "Michael T.",
    rating: 5,
    text: "Revive replaced our entire HVAC system in one day. The crew was professional, clean, and explained every step. Our energy bills have dropped noticeably since the install.",
    date: "2 weeks ago",
  },
  {
    name: "Sarah K.",
    rating: 5,
    text: "Called on a Friday evening with no heat and they had a tech at our door within an hour. Fair pricing and honest diagnosis. Won't use anyone else.",
    date: "1 month ago",
  },
  {
    name: "David R.",
    rating: 5,
    text: "The best HVAC company in Pittsburgh, hands down. They installed a new furnace and AC for us and the work was top-notch. Highly recommend.",
    date: "2 months ago",
  },
  {
    name: "Jennifer M.",
    rating: 5,
    text: "We've used Revive for both heating and cooling service. Always on time, always respectful of our home, and always fair on pricing. Five stars all the way.",
    date: "3 months ago",
  },
  {
    name: "Robert H.",
    rating: 5,
    text: "Had them install a ductless mini-split in our addition. The system works perfectly and the installation was clean and quick. Great attention to detail.",
    date: "3 months ago",
  },
  {
    name: "Lisa W.",
    rating: 5,
    text: "Responsive, knowledgeable, and honest. They diagnosed a problem another company missed and saved us from an expensive unnecessary repair. True professionals.",
    date: "4 months ago",
  },
  {
    name: "James P.",
    rating: 5,
    text: "Annual maintenance plan is worth every penny. Our 15-year-old furnace runs like new thanks to their thorough inspections and tune-ups.",
    date: "5 months ago",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < count ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: (typeof reviews)[0] }) {
  return (
    <div className="flex-shrink-0 w-[380px] bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
      <Stars count={review.rating} />
      <p className="mt-4 text-slate-600 leading-relaxed text-sm">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
          <span className="text-white font-bold text-sm">
            {review.name.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-semibold text-slate-900 text-sm">{review.name}</p>
          <p className="text-xs text-slate-400">{review.date}</p>
        </div>
      </div>
    </div>
  );
}

function InfiniteCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let animationId: number;
    let scrollPos = 0;
    const speed = 0.5;

    function animate() {
      scrollPos += speed;
      if (scrollPos >= el!.scrollWidth / 2) {
        scrollPos = 0;
      }
      el!.scrollLeft = scrollPos;
      animationId = requestAnimationFrame(animate);
    }

    animationId = requestAnimationFrame(animate);

    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => {
      scrollPos = el!.scrollLeft;
      animationId = requestAnimationFrame(animate);
    };

    el.addEventListener("mouseenter", handleMouseEnter);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      el.removeEventListener("mouseenter", handleMouseEnter);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={scrollRef}
      className="flex gap-6 overflow-hidden"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {[...reviews, ...reviews].map((review, i) => (
        <ReviewCard key={`${review.name}-${i}`} review={review} />
      ))}
    </div>
  );
}

const stats = [
  { value: "5.0", label: "Star Rating" },
  { value: "10+", label: "Years Experience" },
  { value: "100%", label: "Satisfaction" },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="/photo-1.jpg"
            alt="Revive Heating & Cooling professional HVAC work"
            fill
            className="object-cover"
            preload
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-2xl">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-8">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-sm font-medium text-white/80">
                  Serving Pittsburgh & Surrounding Areas
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                Reliable HVAC Solutions{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
                  for Your Home
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-lg">
                At Revive, we believe comfort starts at home. Expert heating,
                cooling, and ventilation services you can trust — backed by
                over 10 years of hands-on experience and 5-star reviews.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Button href="/contact" variant="primary">
                  Get a Free Estimate
                </Button>
                <Button href="/services" variant="outline" className="!text-white !border-white/20 hover:!bg-white/10 hover:!border-white/30">
                  Our Services
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="mt-16 flex gap-10">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* About Snapshot */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/10">
                  <Image
                    src="/photo-2.jpg"
                    alt="Revive Heating & Cooling team at work"
                    width={600}
                    height={450}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl -z-10" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div>
                <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
                  About Revive
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                  More Than Just an HVAC Company
                </h2>
                <p className="mt-6 text-slate-600 leading-relaxed">
                  We&apos;re a team of dedicated professionals committed to
                  delivering reliable heating, cooling, and ventilation
                  services you can count on. With over 10 years of hands-on
                  experience and six years proudly operating as an
                  established business, we&apos;ve built a reputation for
                  trusted service across Pittsburgh and the surrounding
                  counties.
                </p>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  Fully licensed and certified, we treat every home and
                  business as if it were our own. At Revive, we&apos;re your
                  comfort partner — committed to delivering dependable
                  service, innovative solutions, and lasting comfort.
                </p>
                <div className="mt-8">
                  <Button href="/contact" variant="secondary">
                    Learn More About Us
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
                What We Do
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                Comprehensive HVAC Services
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                From expert installations and dependable repairs to routine
                maintenance and indoor air quality solutions, we keep your
                systems running smoothly year-round.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.15}>
                <div className="group bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-900/5 hover:border-slate-200 transition-all duration-500">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-primary group-hover:from-primary group-hover:to-primary-light group-hover:text-white transition-all duration-500">
                    {service.icon}
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-6">
                    <Button href="/services" variant="outline" className="!px-0 !border-0 !shadow-none !text-primary hover:!bg-transparent group-hover:!text-accent">
                      Learn More →
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
                Testimonials
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                What Our Clients Say
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Don&apos;t just take our word for it — hear from Pittsburgh
                homeowners who trust Revive with their comfort.
              </p>
            </div>
          </ScrollReveal>
        </div>
        <ScrollReveal>
          <InfiniteCarousel />
        </ScrollReveal>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Let Us Help You Breathe Easier
            </h2>
            <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
              We stay in constant communication with our customers until the
              job is done. Get in touch today for a free quote.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="tel:4123165823" variant="primary">
                Call (412) 316-5823
              </Button>
              <Button href="/contact" variant="outline" className="!text-white !border-white/20 hover:!bg-white/10 hover:!border-white/30">
                Request a Quote
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
