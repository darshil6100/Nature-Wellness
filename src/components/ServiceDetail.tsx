import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import type { Service } from './Services';

interface ServiceDetailProps {
  service: Service;
  onBack: () => void;
  onOpenContactForm: () => void;
}

export default function ServiceDetail({ service, onBack, onOpenContactForm }: ServiceDetailProps) {
  const Icon = service.icon;
  const [mainImage, ...restImages] = service.images;

  return (
    <div className="min-h-screen bg-white">
      {/* Top bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-700 font-semibold hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Services
          </button>
          <button
            onClick={onOpenContactForm}
            className="bg-emerald-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-emerald-700 transition-all hover:scale-105"
          >
            Book This Service
          </button>
        </div>
      </div>

      {/* Hero banner */}
      <div className={`relative bg-gradient-to-br ${service.color} py-20 px-6 overflow-hidden`}>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${mainImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 border border-white/30">
            <Icon className="w-10 h-10 text-white" strokeWidth={2} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{service.title}</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">{service.description}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
          {/* Image gallery */}
          <div>
            <div className="rounded-2xl overflow-hidden shadow-xl mb-4 aspect-[4/3]">
              <img src={mainImage} alt={service.title} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {restImages.map((img, i) => (
                <div key={i} className="rounded-xl overflow-hidden shadow-md aspect-[4/3]">
                  <img src={img} alt={`${service.title} ${i + 2}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <div className={`inline-flex items-center gap-2 ${service.bgColor} ${service.iconColor} px-4 py-2 rounded-full mb-4`}>
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">Key Benefits</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Why {service.title} Is Right for You
            </h2>

            <ul className="space-y-4 mb-8">
              {service.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className={`w-6 h-6 flex-shrink-0 ${service.iconColor}`} />
                  <span className="text-gray-700 leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={onOpenContactForm}
              className={`bg-gradient-to-r ${service.color} text-white px-8 py-3.5 rounded-full font-bold hover:shadow-xl transition-all hover:scale-105`}
            >
              Book This Service
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}