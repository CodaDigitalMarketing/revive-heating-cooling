"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";

const posts = [
  {
    title: "5 Signs Your Furnace Needs Replacing Before Winter",
    excerpt:
      "Don't wait for the first cold snap to discover your furnace is on its last legs. Here are the warning signs every homeowner should watch for.",
    date: "October 15, 2025",
    readTime: "5 min read",
    category: "Heating",
    image: "/photo-6.jpg",
  },
  {
    title: "How to Choose the Right AC System for Your Home",
    excerpt:
      "Central air, ductless mini-splits, or heat pumps — understanding your options is the first step toward reliable summer comfort.",
    date: "September 28, 2025",
    readTime: "7 min read",
    category: "Cooling",
    image: "/photo-7.jpg",
  },
  {
    title: "The Importance of Seasonal HVAC Maintenance",
    excerpt:
      "Regular maintenance isn't just about comfort — it's about safety, efficiency, and protecting your investment for years to come.",
    date: "September 10, 2025",
    readTime: "4 min read",
    category: "Maintenance",
    image: "/photo-8.jpg",
  },
  {
    title: "Understanding SEER Ratings: What They Mean for Your Energy Bills",
    excerpt:
      "Higher SEER doesn't always mean better value. Learn how to balance efficiency ratings with real-world savings for your Pittsburgh home.",
    date: "August 22, 2025",
    readTime: "6 min read",
    category: "Tips",
    image: "/photo-9.jpg",
  },
  {
    title: "Indoor Air Quality: Why It Matters More Than You Think",
    excerpt:
      "From allergens to humidity control, your HVAC system plays a critical role in the air your family breathes every day.",
    date: "August 5, 2025",
    readTime: "5 min read",
    category: "Air Quality",
    image: "/photo-10.jpg",
  },
  {
    title: "Emergency HVAC Repairs: What to Do When Your System Fails",
    excerpt:
      "A step-by-step guide for homeowners dealing with unexpected heating or cooling failures, plus tips on when to call a pro.",
    date: "July 18, 2025",
    readTime: "4 min read",
    category: "Emergency",
    image: "/photo-3.jpg",
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
              Our Blog
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
              Tips & Insights
            </h1>
            <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
              Expert advice on heating, cooling, and keeping your home
              comfortable all year long.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          <ScrollReveal>
            <div className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-500 mb-12">
              <div className="grid md:grid-cols-2">
                <div className="relative aspect-[4/3] md:aspect-auto">
                  <Image
                    src={posts[0].image}
                    alt={posts[0].title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
                      {posts[0].category}
                    </span>
                    <span className="text-sm text-slate-400">
                      {posts[0].date}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 group-hover:text-primary transition-colors duration-500">
                    {posts[0].title}
                  </h2>
                  <p className="mt-3 text-slate-600 leading-relaxed">
                    {posts[0].excerpt}
                  </p>
                  <div className="mt-6">
                    <span className="text-sm font-medium text-primary">
                      Read Article &rarr;
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post, i) => (
              <ScrollReveal key={post.title} delay={i * 0.1}>
                <article className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-500 h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
                        {post.category}
                      </span>
                      <span className="text-xs text-slate-400">
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors duration-500">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-400">
                        {post.date}
                      </span>
                      <span className="text-sm font-medium text-primary">
                        Read &rarr;
                      </span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-slate-900">
              Stay Informed
            </h2>
            <p className="mt-4 text-slate-600 max-w-xl mx-auto">
              Have questions about your HVAC system? Contact us anytime — our
              team is happy to help.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary">
                Ask Us a Question
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
