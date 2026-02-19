import { Stethoscope, Sparkles, Baby, Heart, Leaf, Bone, Activity, Ambulance, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { hospitalData } from '../../data/hospitalData';

const iconMap: Record<string, any> = {
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  baby: Baby,
  heart: Heart,
  leaf: Leaf,
  bone: Bone,
  activity: Activity,
  ambulance: Ambulance
};

const serviceImages: Record<number, string> = {
  2: "https://images.unsplash.com/photo-1606501190025-f3ad6d3ea6ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  3: "https://images.unsplash.com/photo-1758691463331-2ac00e6f676f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  4: "https://images.unsplash.com/photo-1640557019087-07b48bdf1c44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  5: "https://images.unsplash.com/photo-1765290000458-1842cc9f7e02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
};

export function ServicesSection() {
  return (
    <section id="services" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Medical Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive healthcare solutions combining modern medicine with traditional healing practices
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hospitalData.services.map((service) => {
            const Icon = iconMap[service.icon] || Stethoscope;
            const hasImage = serviceImages[service.id];
            
            return (
              <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                {hasImage && (
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={serviceImages[service.id]} 
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                )}
                <CardContent className="p-6">
                  {!hasImage && (
                    <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                      <Icon className="h-6 w-6 text-blue-600 group-hover:text-white" />
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{service.shortDesc}</p>
                  <Button variant="link" className="p-0 h-auto text-blue-600 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="h-4 w-4 ml-1 group-hover:ml-2 transition-all" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
}
