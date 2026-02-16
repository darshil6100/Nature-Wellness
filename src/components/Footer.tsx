import { Leaf, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-gradient-to-b from-emerald-900 to-emerald-950 text-white">
      <div className="absolute inset-0 opacity-5">
        <div
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          className="w-full h-full"
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="w-8 h-8" strokeWidth={2} />
              <span className="text-2xl font-bold">Nature Wellness</span>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              Transform your life through holistic wellness practices rooted in nature and mindfulness.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all hover:scale-110">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="text-white/80 hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Pricing Plans</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Success Stories</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Online Yoga</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Meditation</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Counselling</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Diet Plans</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Group Sessions</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-emerald-400" />
                <span className="text-white/80">+91 7262933957</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-emerald-400" />
                <span className="text-white/80">hello@naturewellness.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2024 Nature Wellness. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 bg-emerald-600/20 backdrop-blur-sm border-t border-emerald-500/20">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
            <Leaf className="w-6 h-6 text-emerald-300" />
            <p className="text-white/90">
              <span className="font-semibold">Start your wellness journey today.</span> Join our community and transform your life naturally.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
