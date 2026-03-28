import { Facebook, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";

const CATEGORIES = [
  "Politics",
  "Sports",
  "Entertainment",
  "Technology",
  "Video News",
  "Breaking News",
];
const QUICK_LINKS = [
  "About Us",
  "Contact",
  "Advertise With Us",
  "Privacy Policy",
  "Terms of Service",
  "RSS Feed",
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      className="bg-[oklch(var(--news-footer))] text-white mt-12"
      aria-label="Footer"
    >
      <div className="max-w-[1200px] mx-auto px-4 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-0 mb-4">
              <span className="text-2xl font-black text-white">UDAK</span>
              <span className="text-2xl font-black text-[oklch(var(--news-red))]">
                CHULLU
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              India's trusted source for breaking news, politics, sports,
              entertainment, and technology coverage.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[oklch(var(--news-red))] flex items-center justify-center transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://twitter.com"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[oklch(var(--news-red))] flex items-center justify-center transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter size={16} />
              </a>
              <a
                href="https://youtube.com"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[oklch(var(--news-red))] flex items-center justify-center transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">
              Categories
            </h3>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <span className="text-gray-400 text-sm cursor-default">
                    {cat}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link}>
                  <span className="text-gray-400 text-sm cursor-default">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-gray-400 text-sm">
                <MapPin
                  size={15}
                  className="flex-shrink-0 mt-0.5 text-[oklch(var(--news-red))]"
                />
                Connaught Place, New Delhi, India
              </li>
              <li className="flex items-center gap-2.5 text-gray-400 text-sm">
                <Phone
                  size={15}
                  className="flex-shrink-0 text-[oklch(var(--news-red))]"
                />
                +91 11-4567890
              </li>
              <li className="flex items-center gap-2.5 text-gray-400 text-sm">
                <Mail
                  size={15}
                  className="flex-shrink-0 text-[oklch(var(--news-red))]"
                />
                news@udakchullu.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © {year} Udakchullu. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-[oklch(var(--news-red))] transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
