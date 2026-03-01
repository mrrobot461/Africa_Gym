import { ArrowRight, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1765728617805-b9f22d64e5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBmaXRuZXNzJTIwdHJhaW5pbmd8ZW58MXx8fHwxNzcxMTU4Njk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Gym fitness training"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-2xl">
          <h1 className="text-3xl md:text-7xl font-bold mb-6">
            Transform Your Body, Transform Your Life
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            Join the ultimate fitness community and achieve your goals with expert trainers and state-of-the-art equipment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-yellow-500 text-black px-8 py-4 rounded-full hover:bg-yellow-600 transition flex items-center justify-center gap-2 group font-bold">
              Start Free Trial
              <ArrowRight className="group-hover:translate-x-1 transition" size={20} />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition flex items-center justify-center gap-2">
              <Play size={20} />
              Watch Video
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="absolute bottom-4 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-500">500+</div>
              <div className="text-gray-300 mt-2">Active Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-500">20+</div>
              <div className="text-gray-300 mt-2">Expert Trainers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-500">50+</div>
              <div className="text-gray-300 mt-2">Classes Weekly</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-500">5+</div>
              <div className="text-gray-300 mt-2">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}