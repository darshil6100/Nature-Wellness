import { Heart, Wind, Headphones, MessageCircle, Utensils, Dumbbell, Sparkles, Users, LucideIcon } from 'lucide-react';
import { useState } from 'react';

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  iconColor: string;
  benefits: string[];
  images: string[];
}

interface ServicesProps {
  onOpenContactForm: () => void;
  onSelectService: (service: Service) => void;
}

export const services: Service[] = [
  {
    icon: Dumbbell,
    title: 'Online Yoga',
    description: 'Live and recorded yoga sessions with certified instructors. Find your balance and strength.',
    color: 'from-emerald-500 to-teal-600',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    benefits: [
      'Improves flexibility, strength, and posture over time',
      'Reduces stress and lowers cortisol levels',
      'Live classes with certified instructors, plus a recorded library',
      'Beginner to advanced tracks so you can progress at your own pace',
      'Small live batches for real-time form correction'
    ],
    images: [
      'https://picsum.photos/seed/online-yoga-1/800/600',
      'https://picsum.photos/seed/online-yoga-2/800/600',
      'https://picsum.photos/seed/online-yoga-3/800/600'
    ]
  },
  {
    icon: Wind,
    title: 'Meditation Sessions',
    description: 'Guided meditation classes to calm your mind and reduce stress. Achieve inner peace.',
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600',
    benefits: [
      'Guided sessions led by experienced meditation coaches',
      'Lowers anxiety and improves emotional regulation',
      'Better sleep quality with evening wind-down sessions',
      'Group and one-on-one formats available',
      'Techniques you can practice independently within weeks'
    ],
    images: [
      'https://picsum.photos/seed/meditation-1/800/600',
      'https://picsum.photos/seed/meditation-2/800/600',
      'https://picsum.photos/seed/meditation-3/800/600'
    ]
  },
  {
    icon: Headphones,
    title: 'Audio Meditation',
    description: 'Curated audio meditation library. Listen anytime, anywhere for instant relaxation.',
    color: 'from-teal-500 to-cyan-600',
    bgColor: 'bg-teal-50',
    iconColor: 'text-teal-600',
    benefits: [
      'Unlimited access to a growing audio library',
      'Offline listening for travel and low-connectivity areas',
      'Sessions ranging from 5 to 45 minutes for any schedule',
      'Categories for focus, sleep, anxiety relief, and energy',
      'New tracks added monthly by certified practitioners'
    ],
    images: [
      'https://picsum.photos/seed/audio-meditation-1/800/600',
      'https://picsum.photos/seed/audio-meditation-2/800/600',
      'https://picsum.photos/seed/audio-meditation-3/800/600'
    ]
  },
  {
    icon: MessageCircle,
    title: 'Counselling Services',
    description: 'Professional counseling with licensed therapists. Your mental health matters.',
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
    benefits: [
      '1-on-1 sessions with licensed, verified therapists',
      'Fully confidential video, audio, or chat-based sessions',
      'Flexible scheduling including evenings and weekends',
      'Specializations in stress, anxiety, relationships, and burnout',
      'Personalized care plans reviewed every few sessions'
    ],
    images: [
      'https://picsum.photos/seed/counselling-1/800/600',
      'https://picsum.photos/seed/counselling-2/800/600',
      'https://picsum.photos/seed/counselling-3/800/600'
    ]
  },
  {
    icon: Utensils,
    title: 'Diet & Nutrition',
    description: 'Personalized diet plans and nutrition guidance from expert nutritionists.',
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-600',
    benefits: [
      'Diet plans tailored to your health goals and lifestyle',
      'Ongoing check-ins with certified nutritionists',
      'Support for weight management, allergies, and conditions',
      'Simple, practical meal guidance, not restrictive fads',
      'Progress tracking with regular plan adjustments'
    ],
    images: [
      'https://picsum.photos/seed/nutrition-1/800/600',
      'https://picsum.photos/seed/nutrition-2/800/600',
      'https://picsum.photos/seed/nutrition-3/800/600'
    ]
  },
  {
    icon: Heart,
    title: 'Holistic Wellness',
    description: 'Comprehensive wellness programs combining multiple practices for complete health.',
    color: 'from-rose-500 to-pink-600',
    bgColor: 'bg-rose-50',
    iconColor: 'text-rose-600',
    benefits: [
      'Combines yoga, meditation, nutrition, and counselling in one plan',
      'A single coordinator overseeing your entire wellness journey',
      'Designed for long-term, sustainable lifestyle change',
      'Regular assessments to track physical and mental progress',
      'Ideal for those who want an all-in-one program'
    ],
    images: [
      'https://picsum.photos/seed/holistic-1/800/600',
      'https://picsum.photos/seed/holistic-2/800/600',
      'https://picsum.photos/seed/holistic-3/800/600'
    ]
  },
  {
    icon: Sparkles,
    title: 'Mindfulness Training',
    description: 'Learn mindfulness techniques to enhance focus and emotional well-being.',
    color: 'from-purple-500 to-violet-600',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
    benefits: [
      'Structured curriculum built around daily practice habits',
      'Improves focus, attention span, and decision-making',
      'Techniques for managing difficult emotions in the moment',
      'Suitable for individuals and corporate teams alike',
      'Certificate of completion at the end of the program'
    ],
    images: [
      'https://picsum.photos/seed/mindfulness-1/800/600',
      'https://picsum.photos/seed/mindfulness-2/800/600',
      'https://picsum.photos/seed/mindfulness-3/800/600'
    ]
  },
  {
    icon: Users,
    title: 'Group Sessions',
    description: 'Join our community in group wellness sessions and build connections.',
    color: 'from-lime-500 to-green-600',
    bgColor: 'bg-lime-50',
    iconColor: 'text-lime-600',
    benefits: [
      'Build accountability and motivation with a like-minded group',
      'Weekly live sessions across yoga, meditation, and discussion circles',
      'Lower cost per session compared to private coaching',
      'A supportive community that celebrates your progress',
      'New groups forming every month for various skill levels'
    ],
    images: [
      'https://picsum.photos/seed/group-sessions-1/800/600',
      'https://picsum.photos/seed/group-sessions-2/800/600',
      'https://picsum.photos/seed/group-sessions-3/800/600'
    ]
  }
];

export default function Services({ onOpenContactForm, onSelectService }: ServicesProps) {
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

                <button
                  onClick={() => onSelectService(service)}
                  className="text-emerald-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all"
                >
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