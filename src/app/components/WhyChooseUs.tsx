import { Stethoscope, Microscope, Ambulance, Leaf, IndianRupee, Shield } from 'lucide-react';
import { hospitalData } from '../../data/hospitalData';

const iconMap: Record<string, any> = {
  stethoscope: Stethoscope,
  microscope: Microscope,
  ambulance: Ambulance,
  leaf: Leaf,
  rupee: IndianRupee,
  shield: Shield
};

export function WhyChooseUs() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Ayush Hospital?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We are committed to providing exceptional healthcare services with modern facilities and traditional healing wisdom.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hospitalData.whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon] || Stethoscope;
            return (
              <div key={item.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
