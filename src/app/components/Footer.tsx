import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, Youtube, Heart } from 'lucide-react';
import { hospitalData } from '../../data/hospitalData';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <div className="text-xl font-bold">A+</div>
              </div>
              <div>
                <h3 className="text-white font-bold">{hospitalData.hospital.name}</h3>
              </div>
            </div>
            <p className="text-sm mb-4">
              {hospitalData.hospital.tagline}
            </p>
            <p className="text-xs text-gray-400">
              Regd. No: {hospitalData.hospital.registrationNo}
            </p>
            <p className="text-xs text-gray-400">
              License: {hospitalData.hospital.licenseNo}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#doctors" className="hover:text-blue-400 transition-colors">Our Doctors</a></li>
              <li><a href="#facilities" className="hover:text-blue-400 transition-colors">Facilities</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
              <li><a href="#appointment" className="hover:text-blue-400 transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              {hospitalData.services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-blue-400 transition-colors">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0 text-blue-400" />
                <div>
                  <p>{hospitalData.hospital.location.address}</p>
                  <p>{hospitalData.hospital.location.area}</p>
                  <p>{hospitalData.hospital.location.city}, {hospitalData.hospital.location.state}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0 text-blue-400" />
                <a href={`tel:${hospitalData.hospital.contact.phone[0].number}`} className="hover:text-blue-400">
                  {hospitalData.hospital.contact.phone[0].number}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-blue-400" />
                <a href={`mailto:${hospitalData.hospital.contact.email.info}`} className="hover:text-blue-400 break-all">
                  {hospitalData.hospital.contact.email.info}
                </a>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-3 text-sm">Follow Us</h4>
              <div className="flex gap-3">
                <a href={hospitalData.hospital.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2 rounded hover:bg-blue-600 transition-colors">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href={hospitalData.hospital.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2 rounded hover:bg-pink-600 transition-colors">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href={hospitalData.hospital.socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2 rounded hover:bg-blue-400 transition-colors">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href={hospitalData.hospital.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2 rounded hover:bg-blue-700 transition-colors">
                  <Linkedin className="h-4 w-4" />
                </a>
                <a href={hospitalData.hospital.socialMedia.youtube} target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2 rounded hover:bg-red-600 transition-colors">
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p className="flex items-center justify-center gap-1 flex-wrap">
            <span>© {new Date().getFullYear()} {hospitalData.hospital.name}. All rights reserved.</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1">
              Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> for better healthcare
            </span>
          </p>
          <p className="mt-2 text-xs text-gray-500">
            Established in {hospitalData.hospital.established} | {hospitalData.hospital.website}
          </p>
        </div>
      </div>
    </footer>
  );
}
