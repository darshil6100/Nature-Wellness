import { Heart, Wind, Headphones, MessageCircle, Utensils, Dumbbell, Sparkles, Users } from 'lucide-react';
import { useState } from 'react';

const services = [
  {
    icon: Dumbbell,
    title: 'Online Yoga',
    description: 'Live and recorded yoga sessions with certified instructors. Find your balance and strength.',
    color: 'from-emerald-500 to-teal-600',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600'
  },
  {
    icon: Wind,
    title: 'Meditation Sessions',
    description: 'Guided meditation classes to calm your mind and reduce stress. Achieve inner peace.',
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600'
  },
  {
    icon: Headphones,
    title: 'Audio Meditation',
    description: 'Curated audio meditation library. Listen anytime, anywhere for instant relaxation.',
    color: 'from-teal-500 to-cyan-600',
    bgColor: 'bg-teal-50',
    iconColor: 'text-teal-600'
  },
  {
    icon: MessageCircle,
    title: 'Counselling Services',
    description: 'Professional counseling with licensed therapists. Your mental health matters.',
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    icon: Utensils,
    title: 'Diet & Nutrition',
    description: 'Personalized diet plans and nutrition guidance from expert nutritionists.',
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-600'
  },
  {
    icon: Heart,
    title: 'Holistic Wellness',
    description: 'Comprehensive wellness programs combining multiple practices for complete health.',
    color: 'from-rose-500 to-pink-600',
    bgColor: 'bg-rose-50',
    iconColor: 'text-rose-600'
  },
  {
    icon: Sparkles,
    title: 'Mindfulness Training',
    description: 'Learn mindfulness techniques to enhance focus and emotional well-being.',
    color: 'from-purple-500 to-violet-600',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600'
  },
  {
    icon: Users,
    title: 'Group Sessions',
    description: 'Join our community in group wellness sessions and build connections.',
    color: 'from-lime-500 to-green-600',
    bgColor: 'bg-lime-50',
    iconColor: 'text-lime-600'
  }
];

export default function Services() {
  const [showAll, setShowAll] = useState(false);
  const displayedServices = showAll ? services : services.slice(0, 4);

  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      ></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-semibold">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Wellness Services for
            <span className="block text-emerald-600">Your Complete Transformation</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of wellness services designed to nurture your body, mind, and spirit.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                <div className={`${service.bgColor} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-8 h-8 ${service.iconColor}`} strokeWidth={2} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                <button className="text-emerald-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More
                  <span className="text-xl">→</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={() => setShowAll(!showAll)}
            className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all hover:scale-105"
          >
            {showAll ? 'Show Less' : 'View All Services'}
          </button>
        </div>
      </div>
    </section>
  );
}
