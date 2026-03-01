import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: '3400',
    period: 'month',
    description: 'Perfect for beginners',
    features: [
      'Access to gym equipment',
      '2 group classes per week',
      'Locker room access',
      'Fitness assessment',
    ],
    popular: false,
  },
  {
    name: 'Premium',
    price: '4400',
    period: 'month',
    description: 'Most popular choice',
    features: [
      'Unlimited gym access',
      'Unlimited group classes',
      '2 personal training sessions',
      'Nutrition consultation',
      'Sauna & steam room',
      'Free guest passes (2/month)',
    ],
    popular: true,
  },
  {
    name: 'Elite',
    price: '5400',
    period: 'month',
    description: 'For serious athletes',
    features: [
      'All Premium features',
      '8 personal training sessions',
      'Custom meal planning',
      'Body composition analysis',
      'Priority class booking',
      'Free merchandise',
      '24/7 gym access',
    ],
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Membership Plans</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan that fits your lifestyle and fitness goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition ${
                plan.popular ? 'ring-4 ring-orange-500 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-orange-500 text-white px-4 py-1 rounded-bl-lg flex items-center gap-1">
                  <Star size={16} fill="white" />
                  <span className="text-sm">Popular</span>
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="text-5xl font-bold">birr{plan.price}</span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>

                <button
                  className={`w-full py-3 rounded-full transition mb-8 ${
                    plan.popular
                      ? 'bg-orange-500 text-white hover:bg-orange-600'
                      : 'bg-gray-100 text-black hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </button>

                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="text-orange-500 flex-shrink-0 mt-0.5" size={20} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600">
            All plans include access to our mobile app and online workout library.{' '}
            <button className="text-orange-500 hover:underline">Compare plans</button>
          </p>
        </div>
      </div>
    </section>
  );
}
