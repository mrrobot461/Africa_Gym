import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              AFRICA <span className="text-yellow-500">GYM</span>
            </h3>
            <p className="text-gray-400 mb-4">
              Transform your body, transform your life. Join us today and start your fitness journey.
            </p>
            <div className="flex gap-4">
              <button className="bg-white/10 p-2 rounded-full hover:bg-yellow-500 transition">
                <Facebook size={20} />
              </button>
              <button className="bg-white/10 p-2 rounded-full hover:bg-yellow-500 transition">
                <Instagram size={20} />
              </button>
              <button className="bg-white/10 p-2 rounded-full hover:bg-yellow-500 transition">
                <Twitter size={20} />
              </button>
              <button className="bg-white/10 p-2 rounded-full hover:bg-yellow-500 transition">
                <Youtube size={20} />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-yellow-500 transition">Home</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-yellow-500 transition">Services</a></li>
              <li><a href="#trainers" className="text-gray-400 hover:text-yellow-500 transition">Trainers</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-yellow-500 transition">Pricing</a></li>
              <li><a href="#testimonials" className="text-gray-400 hover:text-yellow-500 transition">Testimonials</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">Strength Training</li>
              <li className="text-gray-400">Group Classes</li>
              <li className="text-gray-400">Personal Training</li>
              <li className="text-gray-400">HIIT Workouts</li>
              <li className="text-gray-400">Nutrition Coaching</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">123 Fitness Street, Health City, HC 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-yellow-500" />
                <span className="text-gray-400">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-yellow-500" />
                <span className="text-gray-400">info@africagym.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">© 2026 Africa Gym. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}