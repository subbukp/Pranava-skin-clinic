import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pranava Clinic - Professional Dermatology Care",
  description: "Expert dermatology services for healthy, glowing skin. Book your consultation today.",
};

interface NavItem {
  label: string;
  href: string;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navItems: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ];
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
      <header className="bg-white shadow-md sticky top-0 z-50">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              {/* Logo/Brand */}
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-blue-600">
                  Pranava Clinic
                </h1>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-8">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Contact Info & CTA */}
              <div className="hidden lg:flex items-center space-x-4">
                <div className="text-sm text-gray-600">
                  <span className="font-medium">(+91) 8073273060</span>
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors">
                  Book Appointment
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button className="text-gray-700 hover:text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>
      {/* main content*/}
      <main className="min-h-screen">
        {children}
      </main>
      <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Clinic Info */}
              <div>
                <h3 className="text-xl font-bold mb-4">Pranava Clinic</h3>
                <p className="text-gray-400 mb-4">
                  Professional dermatology care for healthy, radiant skin.
                </p>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>📍 Kumaraswamy layout</p>
                  <p>📞 (+91) 8073273060</p>
                  <p>✉️ info@pranavaclinic.com</p>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>{/* Services */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Services</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Skin Consultation</li>
                  <li>Acne Treatment</li>
                  <li>Anti-Aging</li>
                  <li>Laser Therapy</li>
                  <li>Cosmetic Procedures</li>
                </ul>
              </div>

              {/* Hours */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Clinic Hours</h4>
                <div className="space-y-2 text-gray-400 text-sm">
                  <p>Monday - Saturday: 4:00 PM - 8:00 PM</p>
                  <p>Sunday: Closed</p>
                  <p className="text-blue-400 font-medium mt-4">
                    Emergency: 24/7 Available
                  </p>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2025 Pranava Clinic. All rights reserved.</p>
</div></div></footer>
      </body>
    </html>
  );
}
