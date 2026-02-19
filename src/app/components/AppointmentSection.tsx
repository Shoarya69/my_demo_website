import { Calendar, User, Phone, Mail, Clock, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent } from './ui/card';
import { hospitalData } from '../../data/hospitalData';

export function AppointmentSection() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle appointment booking
  };

  return (
    <section id="appointment" className="py-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Book an Appointment
            </h2>
            <p className="text-lg text-gray-600">
              Schedule your visit with our expert doctors. We're here to help you!
            </p>
          </div>

          <Card className="shadow-xl">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Details */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <User className="h-5 w-5 text-blue-600" />
                    Personal Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <Input placeholder="Enter your full name" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Age
                      </label>
                      <Input type="number" placeholder="Enter your age" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <Input type="tel" placeholder="+91 98765 43210" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <Input type="email" placeholder="your.email@example.com" />
                    </div>
                  </div>
                </div>

                {/* Appointment Details */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    Appointment Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Department *
                      </label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose department" />
                        </SelectTrigger>
                        <SelectContent>
                          {hospitalData.services.map((service) => (
                            <SelectItem key={service.id} value={service.name}>
                              {service.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Doctor
                      </label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose doctor (optional)" />
                        </SelectTrigger>
                        <SelectContent>
                          {hospitalData.doctors.map((doctor) => (
                            <SelectItem key={doctor.id} value={doctor.name}>
                              {doctor.name} - {doctor.specialty}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Date *
                      </label>
                      <Input type="date" required min={new Date().toISOString().split('T')[0]} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Time *
                      </label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose time slot" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="9-10">9:00 AM - 10:00 AM</SelectItem>
                          <SelectItem value="10-11">10:00 AM - 11:00 AM</SelectItem>
                          <SelectItem value="11-12">11:00 AM - 12:00 PM</SelectItem>
                          <SelectItem value="12-1">12:00 PM - 1:00 PM</SelectItem>
                          <SelectItem value="2-3">2:00 PM - 3:00 PM</SelectItem>
                          <SelectItem value="3-4">3:00 PM - 4:00 PM</SelectItem>
                          <SelectItem value="4-5">4:00 PM - 5:00 PM</SelectItem>
                          <SelectItem value="5-6">5:00 PM - 6:00 PM</SelectItem>
                          <SelectItem value="6-7">6:00 PM - 7:00 PM</SelectItem>
                          <SelectItem value="7-8">7:00 PM - 8:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for Visit / Symptoms
                  </label>
                  <Textarea 
                    placeholder="Please describe your health concern or reason for appointment..."
                    className="min-h-[100px]"
                  />
                </div>

                {/* Submit Button */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button type="submit" size="lg" className="flex-1 bg-blue-600 hover:bg-blue-700">
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Appointment
                  </Button>
                  <Button type="button" size="lg" variant="outline" className="flex-1" asChild>
                    <a href={`tel:${hospitalData.hospital.contact.phone[3].number}`}>
                      <Phone className="h-5 w-5 mr-2" />
                      Call to Book
                    </a>
                  </Button>
                </div>

                {/* Info Note */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-gray-700">
                      <p className="font-semibold mb-1">Important Information:</p>
                      <ul className="list-disc list-inside space-y-1 text-xs">
                        <li>Please arrive 15 minutes before your scheduled appointment</li>
                        <li>Bring all previous medical records and prescriptions</li>
                        <li>Our team will confirm your appointment via phone/SMS</li>
                        <li>For emergency cases, please call our emergency number directly</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Emergency Contact Card */}
          <Card className="mt-6 bg-red-50 border-red-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-lg font-bold text-red-900 mb-1">Medical Emergency?</h3>
                  <p className="text-sm text-red-700">Call our emergency helpline immediately</p>
                </div>
                <Button size="lg" className="bg-red-600 hover:bg-red-700" asChild>
                  <a href={`tel:${hospitalData.hospital.contact.phone[1].number}`}>
                    <Phone className="h-5 w-5 mr-2" />
                    {hospitalData.hospital.contact.phone[1].number}
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
