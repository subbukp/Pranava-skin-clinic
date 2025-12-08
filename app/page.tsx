import Image from "next/image";

interface Service{
  title: string;
  description: string;
  icon: string;
  features: string[];
}

interface Stat {
  number: string;
  label: string;
}

interface Testimonial{
  name: string;
  text: string;
  rating: number;
}

export default function Home(){
  const services: Service[] = [
    {
      title: "Skin Consultation",
      description: "Comprehensive skin analysis and personalized treatment plans",
      icon: "🔍",
      features: ["Skin Type Analysis", "Custom Treatment Plans", "Progress Tracking"]
    },
    {
      title: "Acne Treatment",
      description: "Advanced treatments for all types of acne conditions",
      icon: "💊",
      features: ["Medical Grade Treatments", "Scar Prevention", "Lifestyle Counseling"]
    },
    {
      title: "Anti-Aging",
      description: "Rejuvenate your skin with cutting-edge cosmetic procedures",
      icon: "✨",
      features: ["Wrinkle Reduction", "Skin Tightening", "Preventive Care"]
    },
    {
      title: "Laser Therapy",
      description: "State-of-the-art laser treatments for various skin concerns",
      icon: "⚡",
      features: ["Hair Removal", "Pigmentation Treatment", "Vascular Lesions"]
    }
  ]

  const stats:Stat[] = [
    { number: "500+", label: "Happy Patients" },
    { number: "5+", label: "Years Experience" },
    { number: "15+", label: "Treatments Available" },
    { number: "98%", label: "Satisfaction Rate" }
  ]

const testimonials:Testimonial[] = [
  {
    name: "Sarah M.",
    text: "Dr. Nagalakshmi transformed my skin completely. The acne treatment was amazing!",
    rating: 5
  },
  {
    name: "Rajesh K.",
    text: "Professional service and excellent results. Highly recommend Pranava Clinic.",
    rating: 5
  },
  {
    name: "Priya S.",
    text: "The anti-aging treatments made me look years younger. Thank you!",
    rating: 5
  }
]


  return(
    <div className="min-h-screen">
      {/* Hero Section with Background */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-transparent"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Welcome to <span className="text-blue-600">Pranava Clinic</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              Professional dermatology care for healthy, radiant skin.
              Your journey to glowing skin starts here with personalized treatments and expert care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Book Consultation
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300">
                View Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive dermatological care using the latest technology and techniques
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-5xl mb-6 text-center">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-center leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                      <span className="text-blue-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
            <p className="text-xl text-gray-600">Real results from real patients</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="font-semibold text-gray-900">- {testimonial.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Skin?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Take the first step towards healthier, more radiant skin.
            Schedule your consultation today and discover the difference professional care makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              📞 Call Now: (+91) 8073273060
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-blue-600 transition-all duration-300">
              📧 Email Us
            </button>
          </div>
        </div>
      </section>
      
    </div>
    
    
  )
}
