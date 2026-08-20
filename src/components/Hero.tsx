import { Leaf, ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenContactForm: () => void;
}

export default function Hero({ onOpenContactForm }: HeroProps) {
  const handleExploreServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/70 via-green-800/60 to-emerald-900/70"></div>
      </div>

      <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="flex items-center gap-2 text-white"
          >
            <Leaf className="w-8 h-8" strokeWidth={2} />
            <span className="text-2xl font-bold tracking-tight">Nature Wellness</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="text-white/90 hover:text-white transition-colors font-medium"
            >
              About
            </a>
            <a
              href="#services"
              onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="text-white/90 hover:text-white transition-colors font-medium"
            >
              Services
            </a>
            <a
              href="#features"
              onClick={(e) => { e.preventDefault(); document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="text-white/90 hover:text-white transition-colors font-medium"
            >
              Features
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="text-white/90 hover:text-white transition-colors font-medium"
            >
              Contact
            </a>
            <button
              onClick={onOpenContactForm}
              className="bg-white text-emerald-800 px-6 py-2.5 rounded-full font-semibold hover:bg-emerald-50 transition-all hover:scale-105"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-5 py-2 rounded-full mb-6 border border-white/20">
          <Leaf className="w-4 h-4" />
          <span className="text-sm font-medium">Your Journey to Wellness Begins Here</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Embrace Natural
          <span className="block text-emerald-300">Wellness & Harmony</span>
        </h1>

        <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
          Transform your life with our holistic wellness services. From yoga and meditation to personalized counseling and nutrition guidance.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleExploreServices}
            className="group bg-white text-emerald-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-50 transition-all hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-2"
          >
            Explore Services
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={onOpenContactForm}
            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all hover:scale-105"
          >
            Book a Session
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-white/70 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}