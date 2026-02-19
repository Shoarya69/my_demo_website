import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { hospitalData } from '../../data/hospitalData';

export function ContactSection() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions? We're here to help. Contact us for appointments or any medical queries.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Phone Numbers</h3>
                    {hospitalData.hospital.contact.phone.slice(0, 3).map((phone, idx) => (
                      <div key={idx} className="mb-2">
                        <p className="text-sm text-gray-600">{phone.type}</p>
                        <a href={`tel:${phone.number}`} className="text-blue-600 font-medium hover:underline">
                          {phone.number}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Email Address</h3>
                    <a href={`mailto:${hospitalData.hospital.contact.email.info}`} className="text-blue-600 hover:underline text-sm">
                      {hospitalData.hospital.contact.email.info}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Address</h3>
                    <p className="text-sm text-gray-600">
                      {hospitalData.hospital.location.address}<br />
                      {hospitalData.hospital.location.area}<br />
                      {hospitalData.hospital.location.city}, {hospitalData.hospital.location.state} - {hospitalData.hospital.location.pincode}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">OPD Timings</h3>
                    <div className="text-sm space-y-1">
                      <p><span className="font-medium">Mon-Fri:</span> {hospitalData.hospital.timing.opd.monday_friday}</p>
                      <p><span className="font-medium">Saturday:</span> {hospitalData.hospital.timing.opd.saturday}</p>
                      <p><span className="font-medium">Sunday:</span> {hospitalData.hospital.timing.opd.sunday}</p>
                      <p className="text-red-600 font-medium mt-2">Emergency: 24x7</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-2 mb-6">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Send Us a Message</h3>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Your Name *
                      </label>
                      <Input placeholder="Enter your full name" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <Input type="tel" placeholder="+91 98765 43210" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <Input type="email" placeholder="your.email@example.com" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject
                      </label>
                      <Input placeholder="Appointment / Query / Feedback" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <Textarea 
                      placeholder="Please describe your query or message..."
                      className="min-h-[150px]"
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700">
                    <Send className="h-5 w-5 mr-2" />
                    Send Message
                  </Button>
                </form>

                {/* Quick Contact Buttons */}
                <div className="mt-8 pt-8 border-t">
                  <p className="text-sm text-gray-600 mb-4">Prefer to reach us directly?</p>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline" asChild>
                      <a href={`tel:${hospitalData.hospital.contact.phone[0].number}`}>
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now
                      </a>
                    </Button>
                    <Button variant="outline" asChild>
                      <a href={`https://wa.me/${hospitalData.hospital.contact.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <Card className="mt-6">
              <CardContent className="p-0">
                <div className="h-[300px] bg-gray-200 rounded-lg overflow-hidden">
                  <iframe
                    src={hospitalData.hospital.location.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="Hospital Location"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
