
export default function Footer() {
  return (
    <footer className="bg-slate-950 px-5 pt-16 text-slate-300 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <a href="#home" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl brand-gradient text-xl font-bold text-white">
              D
            </div>
            <span className="text-2xl font-extrabold text-white">
              Dev Stack
            </span>
          </a>

          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
            Discover modern development technologies and build your perfect
            tech stack. Start your journey toward becoming a better developer.
          </p>

          <div className="mt-6 flex gap-3">
            {[
              { name: "GitHub", url: "https://github.com/" },
              { name: "Twitter", url: "https://twitter.com/" },
              { name: "LinkedIn", url: "https://linkedin.com/" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold transition hover:border-pink-500 hover:text-pink-400"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>

        {/* Product */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">Product</h3>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><a href="#technologies" className="hover:text-pink-400">Technologies</a></li>
            <li><a href="#projects" className="hover:text-pink-400">Projects</a></li>
            <li><a href="#about" className="hover:text-pink-400">About Us</a></li>
            <li><a href="#contact" className="hover:text-pink-400">Contact</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">Company</h3>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><a href="#about" className="hover:text-pink-400">Our Story</a></li>
            <li><a href="#about" className="hover:text-pink-400">Our Mission</a></li>
            <li><a href="#contact" className="hover:text-pink-400">Get in Touch</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">Legal</h3>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><a href="#privacy" className="hover:text-pink-400">Privacy Policy</a></li>
            <li><a href="#terms" className="hover:text-pink-400">Terms of Service</a></li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-slate-800 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Dev Stack. All rights reserved.</p>

          <div className="flex gap-5">
            <a href="#privacy" className="hover:text-pink-400">Privacy</a>
            <a href="#terms" className="hover:text-pink-400">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
