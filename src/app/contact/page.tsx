"use client";

import { useState, FormEvent } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const contactInfo = [
  {
    label: "Phone",
    value: "(412) 316-5823",
    href: "tel:4123165823",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: "Address",
    value: "7424 Washington Ave, Swissvale, PA 15218",
    href: null,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: "Hours",
    value: "Mon–Fri: 9:00 AM – 5:00 PM",
    href: null,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errs.email = "Enter a valid email";
    if (formData.phone && !/^[\d\s()+-]{7,}$/.test(formData.phone))
      errs.phone = "Enter a valid phone number";
    if (!formData.message.trim()) errs.message = "Message is required";
    return errs;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  }

  function handleChange(
    field: keyof FormData,
    value: string
  ) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  const inputBase =
    "w-full px-4 py-3 rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 transition-all duration-300 outline-none";
  const inputNormal = "border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10";
  const inputError = "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100";

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
              Get in Touch
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
              Contact Us
            </h1>
            <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
              Ready for reliable comfort? Drop us a line for a free quote, or
              if you have questions or special requests.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <ScrollReveal direction="left">
                <h2 className="text-2xl font-bold text-slate-900 mb-8">
                  Contact Information
                </h2>
                <div className="space-y-6">
                  {contactInfo.map((info) => (
                    <div key={info.label} className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-500">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-slate-900 font-medium hover:text-primary transition-colors duration-300"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-slate-900 font-medium">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-2">
                    Service Area
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    We provide services across Pittsburgh, surrounding
                    counties, and cities — including Swissvale, Edgewood,
                    Wilkinsburg, Forest Hills, and the greater Allegheny
                    County area.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal direction="right">
                {submitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-12 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-green-900 mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-green-700">
                      Thank you for reaching out. We&apos;ll get back to you
                      within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="John Smith"
                          className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                          value={formData.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-sm text-red-500">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          placeholder="john@example.com"
                          className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-sm text-red-500">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="(412) 555-0000"
                          className={`${inputBase} ${errors.phone ? inputError : inputNormal}`}
                          value={formData.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-sm text-red-500">{errors.phone}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Service Needed
                        </label>
                        <select
                          className={`${inputBase} ${inputNormal}`}
                          value={formData.service}
                          onChange={(e) => handleChange("service", e.target.value)}
                        >
                          <option value="">Select a service</option>
                          <option value="heating">Heating</option>
                          <option value="cooling">Cooling</option>
                          <option value="maintenance">Maintenance</option>
                          <option value="emergency">Emergency Repair</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Tell us about your project or issue..."
                        className={`${inputBase} ${errors.message ? inputError : inputNormal} resize-none`}
                        value={formData.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-sm text-red-500">{errors.message}</p>
                      )}
                    </div>

                    <Button type="submit" variant="primary" className="w-full sm:w-auto">
                      Send Message
                    </Button>
                  </form>
                )}
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
