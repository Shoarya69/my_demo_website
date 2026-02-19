import { Ambulance, Heart, Activity, Microscope, Bed, Zap } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const facilities = [
  {
    id: 1,
    name: "24/7 Emergency Care",
    description: "Fully equipped emergency department with trauma bay and advanced life support",
    icon: Ambulance,
    image: "https://images.unsplash.com/photo-1721114989769-0423619f03d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    features: ["Advanced Ambulance", "Trauma Bay", "Ventilator Support"]
  },
  {
    id: 2,
    name: "Intensive Care Unit",
    description: "Modern ICU with central monitoring and experienced critical care team",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1702428903130-dda216ebd63f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    features: ["10 Bedded ICU", "Central Monitoring", "Isolation Rooms"]
  },
  {
    id: 3,
    name: "Operation Theatre",
    description: "Modular OTs with laminar airflow and advanced surgical equipment",
    icon: Activity,
    image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    features: ["3 Modular OTs", "Laminar Airflow", "Latest Equipment"]
  },
  {
    id: 4,
    name: "Diagnostic Center",
    description: "Complete diagnostic services with latest technology and expert pathologists",
    icon: Microscope,
    image: "https://images.unsplash.com/photo-1768498950637-88d073faa491?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    features: ["Digital X-Ray", "CT Scan", "Pathology Lab"]
  },
  {
    id: 5,
    name: "In-Patient Wards",
    description: "Comfortable patient rooms with modern amenities and 24/7 nursing care",
    icon: Bed,
    image: "https://images.unsplash.com/photo-1650174378624-c9ab2c99e512?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    features: ["Private Rooms", "24/7 Nursing", "Modern Amenities"]
  },
  {
    id: 6,
    name: "Ayurveda Center",
    description: "Traditional Panchakarma therapy and herbal treatment center",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1765290000458-1842cc9f7e02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    features: ["Panchakarma", "Herbal Therapy", "Yoga Center"]
  }
];

export function FacilitiesSection() {
  return (
    <section id="facilities" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            World-Class Facilities
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            State-of-the-art infrastructure and modern medical equipment for superior patient care
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility) => {
            const Icon = facility.icon;
            return (
              <Card key={facility.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={facility.image} 
                    alt={facility.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center mb-2">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{facility.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{facility.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {facility.features.map((feature, idx) => (
                      <span key={idx} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
