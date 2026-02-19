import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    location: "Jodhpur, Rajasthan",
    rating: 5,
    image: "https://images.unsplash.com/photo-1752084794888-0b27a762b6fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    text: "Excellent hospital with modern facilities and caring staff. Dr. Sharma treated my diabetes with a holistic approach combining both modern medicine and Ayurveda. Highly recommended!",
    treatment: "Diabetes Management"
  },
  {
    id: 2,
    name: "Sunita Devi",
    location: "Jodhpur, Rajasthan",
    rating: 5,
    image: "https://images.unsplash.com/photo-1685657814797-83706c4e5279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    text: "I had my mother's knee replacement surgery here. The care provided by Dr. Choudhary and his team was exceptional. The recovery was smooth and my mother is walking comfortably now.",
    treatment: "Orthopedic Surgery"
  },
  {
    id: 3,
    name: "Priya Sharma",
    location: "Jodhpur, Rajasthan",
    rating: 5,
    image: "https://images.unsplash.com/photo-1661340659597-e7600d150414?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    text: "Dr. Meena Gupta delivered my baby with such care and compassion. The maternity ward is excellent with all modern amenities. Thank you Ayush Hospital for making this journey beautiful!",
    treatment: "Maternity Care"
  },
  {
    id: 4,
    name: "Anil Rathore",
    location: "Jodhpur, Rajasthan",
    rating: 5,
    image: "https://images.unsplash.com/photo-1752084794888-0b27a762b6fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    text: "The dermatology department is top-notch. Dr. Priya Singhania treated my skin condition with latest technology. The results are amazing and the staff is very professional.",
    treatment: "Dermatology"
  },
  {
    id: 5,
    name: "Kavita Mehta",
    location: "Jodhpur, Rajasthan",
    rating: 5,
    image: "https://images.unsplash.com/photo-1685657814797-83706c4e5279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    text: "My son received excellent pediatric care from Dr. Suresh Mehta. He is very patient with children and explains everything clearly. We trust Ayush Hospital completely for our child's health.",
    treatment: "Pediatric Care"
  },
  {
    id: 6,
    name: "Vikram Singh",
    location: "Jodhpur, Rajasthan",
    rating: 5,
    image: "https://images.unsplash.com/photo-1752084794888-0b27a762b6fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    text: "The Ayurvedic Panchakarma treatment was life-changing. Dr. Anil Joshi's expertise in traditional healing is remarkable. I feel rejuvenated and healthier than ever before.",
    treatment: "Ayurvedic Treatment"
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Patient Testimonials
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear what our patients say about their experience at Ayush Hospital
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                    <div className="flex gap-0.5 mt-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                
                <Quote className="h-8 w-8 text-blue-200 mb-2" />
                
                <p className="text-gray-700 text-sm mb-3 italic">
                  "{testimonial.text}"
                </p>
                
                <div className="pt-3 border-t">
                  <span className="text-xs font-semibold text-blue-600">
                    {testimonial.treatment}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-sm text-gray-600">
            Join thousands of satisfied patients who trust Ayush Hospital for their healthcare needs
          </p>
        </div>
      </div>
    </section>
  );
}
