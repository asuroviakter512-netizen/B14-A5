
import { useState } from "react";
import TechnologySection from "./components/TechnologySection";
import Footer from "./components/Footer";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Technologies", href: "#technologies" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          {/* Mobile Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-slate-800 md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl brand-gradient text-xl font-bold text-white">
              D
            </div>
            <span className="brand-text text-2xl font-extrabold">
              Dev Stack
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-pink-600"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button className="hidden text-sm font-semibold text-slate-700 transition hover:text-pink-600 sm:block">
              Sign In
            </button>

            <button className="rounded-full brand-gradient px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5 sm:px-6 sm:text-sm">
              Sign Up
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg md:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-medium text-slate-700 hover:text-pink-600"
                >
                  {link.name}
                </a>
              ))}

              <button className="w-fit font-semibold text-slate-700">
                Sign In
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>

        {/* Hero Section */}
        <section
          id="home"
          className="overflow-hidden bg-gradient-to-b from-orange-50/70 via-white to-purple-50/40"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">

            {/* Hero Text */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-100 bg-white px-4 py-2 text-sm font-semibold text-pink-600 shadow-sm">
                <span>✦</span>
                <span>Your Developer Journey Starts Here</span>
              </div>

              <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Build Your
                <span className="brand-text"> Dream Tech Stack</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                Discover powerful development technologies, explore modern
                tools, and create your perfect tech stack. Everything you need
                to start building amazing digital experiences is right here.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#technologies"
                  className="rounded-full brand-gradient px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                >
                  Explore Technologies →
                </a>

                <a
                  href="#about"
                  className="rounded-full border-2 border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-slate-700 transition hover:border-pink-400 hover:text-pink-600"
                >
                  Learn More
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-500">
                <span>✓ Beginner Friendly</span>
                <span>✓ Modern Technologies</span>
                <span>✓ Build Your Stack</span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-orange-200/40 blur-3xl"></div>
              <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-purple-200/50 blur-3xl"></div>

              <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-3 shadow-2xl shadow-purple-100">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85"
                  alt="Developer workspace with computer and programming setup"
                  className="h-72 w-full rounded-2xl object-cover sm:h-96"
                />

                <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-lg backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-wider text-pink-600">
                    Your next big idea
                  </p>
                  <p className="mt-1 text-lg font-bold text-slate-800">
                    Starts with the right stack.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Technology Section */}
        <TechnologySection />

        {/* Other Sections */}
        <section id="projects" className="scroll-mt-24 py-8"></section>
        <section id="about" className="scroll-mt-24 py-8"></section>
        <section id="contact" className="scroll-mt-24 py-8"></section>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
