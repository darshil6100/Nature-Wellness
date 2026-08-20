import { Shield, Clock, Award, Users, Video, Calendar } from 'lucide-react';

interface FeaturesProps {
  onOpenContactForm: () => void;
}

const features = [
  {
    icon: Video,
    title: 'Live & On-Demand',
    description: 'Access live sessions or watch recorded content at your convenience'
  },
  {
    icon: Users,
    title: 'Expert Instructors',
    description: 'Learn from certified professionals with years of experience'
  },
  {
    icon: Calendar,
    title: 'Flexible Scheduling',
    description: 'Book sessions that fit your lifestyle and timezone'
  },
  {
    icon: Shield,
    title: 'Safe & Secure',
    description: 'Your privacy and data security are our top priorities'
  },
  {
    icon: Clock,
    title: '24/7 Access',
    description: 'Practice wellness anytime with our extensive resource library'
  },
  {
    icon: Award,
    title: 'Certified Programs',
    description: 'All programs are professionally designed and certified'
  }
];

export default function Features({ onOpenContactForm }: FeaturesProps) {
  return (
    <section id="features" className="py-24 px-6 relative">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/95 to-green-900/95"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6 border border-white/20">
              <Award className="w-4 h-4" />
              <span className="text-sm font-semibold">Why Choose Us</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Your Wellness Journey,
              <span className="block text-emerald-300">Simplified & Enhanced</span>
            </h2>

            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              We combine ancient wellness practices with modern technology to create a transformative experience tailored just for you.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white/5 backdrop-blur-sm p-5 rounded-xl border border-white/10">
                <div className="bg-emerald-500 rounded-lg p-2 mt-1">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Trusted Platform</h3>
                  <p className="text-white/80">Join thousands of satisfied members on their wellness journey</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white/5 backdrop-blur-sm p-5 rounded-xl border border-white/10">
                <div className="bg-green-500 rounded-lg p-2 mt-1">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Community Support</h3>
                  <p className="text-white/80">Connect with like-minded individuals on the same path</p>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenContactForm}
              className="mt-8 bg-white text-emerald-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-50 transition-all hover:scale-105 hover:shadow-2xl"
            >
              Start Your Journey Today
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all hover:scale-105 hover:shadow-2xl"
                >
                  <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-white/80 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}