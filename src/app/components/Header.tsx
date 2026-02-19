import { useState } from 'react';
import { Phone, Clock, Mail, Menu, X, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { hospitalData } from '../../data/hospitalData';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Doctors', href: '#doctors' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-blue-600 text-white py-2 text-sm">
        <div className="container mx-auto px-4 flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <a href={`tel:${hospitalData.hospital.contact.phone[0].number}`} className="flex items-center gap-1 hover:text-blue-100">
              <Phone className="h-3 w-3" />
              <span>{hospitalData.hospital.contact.phone[0].number}</span>
            </a>
            <a href={`mailto:${hospitalData.hospital.contact.email.info}`} className="flex items-center gap-1 hover:text-blue-100">
              <Mail className="h-3 w-3" />
              <span className="hidden sm:inline">{hospitalData.hospital.contact.email.info}</span>
            </a>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span className="text-xs">Emergency 24x7</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <div className="text-2xl font-bold">A+</div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-600">{hospitalData.hospital.name}</h1>
              <p className="text-xs text-gray-600">{hospitalData.hospital.tagline}</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <a href="#appointment">Book Appointment</a>
            </Button>
            <Button size="sm" className="bg-red-600 hover:bg-red-700" asChild>
              <a href={`tel:${hospitalData.hospital.contact.phone[1].number}`}>
                Emergency
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-blue-600 font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-2 pt-2">
                <Button variant="outline" size="sm" asChild>
                  <a href="#appointment">Book Appointment</a>
                </Button>
                <Button size="sm" className="bg-red-600 hover:bg-red-700" asChild>
                  <a href={`tel:${hospitalData.hospital.contact.phone[1].number}`}>
                    Emergency Call
                  </a>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
