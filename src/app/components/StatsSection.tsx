import { Users, UserCheck, Calendar, Heart, Activity, Clock } from 'lucide-react';
import { hospitalData } from '../../data/hospitalData';

const iconMap: Record<string, any> = {
  users: Users,
  doctor: UserCheck,
  calendar: Calendar,
  family: Heart,
  surgery: Activity,
  clock: Clock
};

export function StatsSection() {
  return (
    <section className="py-12 bg-blue-600 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {hospitalData.stats.map((stat) => {
            const Icon = iconMap[stat.icon] || Activity;
            return (
              <div key={stat.id} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-blue-100">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
