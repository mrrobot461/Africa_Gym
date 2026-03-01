import { Instagram, Twitter, Linkedin } from 'lucide-react';

const trainers = [
  {
    name: 'Sarah Yihune',
    specialty: 'Strength & Conditioning',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop',
    experience: '8 years',
  },
  {
    name: 'Bereket Temesgen',
    specialty: 'HIIT & Cardio',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop',
    experience: '6 years',
  },
  {
    name: 'Winta Bekele',
    specialty: 'Yoga & Pilates',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    experience: '10 years',
  },
  {
    name: 'David Solomon',
    specialty: 'Personal Training',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    experience: '7 years',
  },
];

export function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Trainers</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our certified professionals are dedicated to helping you achieve your fitness goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-8">
                  <div className="flex gap-4">
                    <button className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-orange-500 transition">
                      <Instagram size={20} className="text-white" />
                    </button>
                    <button className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-orange-500 transition">
                      <Twitter size={20} className="text-white" />
                    </button>
                    <button className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-orange-500 transition">
                      <Linkedin size={20} className="text-white" />
                    </button>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-1">{trainer.name}</h3>
              <p className="text-orange-500 mb-1">{trainer.specialty}</p>
              <p className="text-gray-600">{trainer.experience} experience</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
