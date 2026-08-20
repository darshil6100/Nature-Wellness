import { User, BadgeCheck, Star, Quote, ArrowRight } from 'lucide-react';
import facilitator from "../assets/facilator.jpeg";

interface AboutUsProps {
  onOpenContactForm: () => void;
}

const aboutStats = [
  { label: 'Patients Treated', value: '500+' },
  { label: 'Medical Qualification', value: 'BNYS' },
  { label: 'Approach to Care', value: 'Holistic' }
];

const credentials = [
  'BNYS Doctor',
  'Yoga & Naturopathy',
  'Lifestyle & Wellness Guidance'
];

export default function AboutUs({ onOpenContactForm }: AboutUsProps) {
  return (
    <section
      id="about"
      className="py-24 px-6 relative bg-gradient-to-b from-white to-emerald-50/50"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-4">
            <User className="w-4 h-4" />
            <span className="text-sm font-semibold">
              About Me
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet
            <span className="block text-emerald-600">
              Dr. Aakanksha Koshti
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 leading-relaxed">
            A doctor-led approach to holistic wellness, combining clinical
            understanding with yoga, naturopathy, lifestyle and mindful living.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Photo */}
          <div className="relative flex justify-center lg:justify-start">
            <div className="absolute -inset-4 bg-gradient-to-br from-emerald-200 to-teal-200 rounded-[2.5rem] rotate-3 opacity-60" />

            <div className="relative w-full max-w-md aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white bg-emerald-50">
              <img
                src={facilitator}
                alt="Dr. Aakanksha Koshti, BNYS"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Professional Badge */}
            <div className="absolute -bottom-6 -right-2 lg:right-8 bg-white rounded-2xl shadow-xl px-6 py-4 flex items-center gap-3 border border-gray-100">
              <div className="bg-emerald-100 rounded-xl p-2.5">
                <BadgeCheck className="w-6 h-6 text-emerald-600" />
              </div>

              <div>
                <p className="font-bold text-gray-900 text-sm">
                  BNYS Doctor
                </p>
                <p className="text-gray-500 text-xs">
                  Naturopathy & Yogic Sciences
                </p>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">
              Dr. Aakanksha Koshti
            </h3>

            <p className="text-emerald-600 font-semibold text-lg mb-6">
              BNYS Doctor | Holistic Wellness Practitioner
            </p>

            <p className="text-gray-600 leading-relaxed mb-4">
              I am a Bachelor of Naturopathy and Yogic Sciences (BNYS)
              doctor with a deep interest in helping people understand
              their health beyond symptoms and treatment.
            </p>

            <p className="text-gray-600 leading-relaxed mb-4">
              My clinical experience working with patients has shown me
              how closely our physical health is connected with our
              lifestyle, nutrition, movement, sleep, stress and emotional
              well-being.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              I believe that meaningful wellness begins with understanding
              the individual as a whole. My approach brings together
              naturopathy, yoga, mindful living, nutrition and practical
              lifestyle guidance to help individuals make sustainable
              changes that fit into their everyday lives.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl p-4 text-center shadow-sm border border-gray-100"
                >
                  <p className="text-2xl md:text-3xl font-bold text-emerald-600">
                    {stat.value}
                  </p>

                  <p className="text-xs text-gray-500 mt-1 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Personal Quote */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 flex gap-4 mb-8">
              <Quote className="w-8 h-8 text-emerald-400 flex-shrink-0" />

              <p className="text-emerald-900 italic leading-relaxed">
                "I believe wellness begins with understanding yourself —
                your body, your mind and the habits that shape your everyday
                life."
              </p>
            </div>

            {/* Credentials */}
            <div className="flex flex-wrap gap-3 mb-8">
              {credentials.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-gray-700"
                >
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={onOpenContactForm}
              className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-8 py-3.5 rounded-full font-bold hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2"
            >
              Book a Consultation
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}