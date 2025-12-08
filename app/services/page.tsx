// TypeScript interfaces for our services data
interface Treatment {
    id: string;
    title: string;
    icon: string;
    shortDescription: string;
    fullDescription: string;
    duration: string;
    sessions: string;
    priceRange: string;
    benefits: string[];
    process: string[];
    suitableFor: string[];
  }
  
  export default function ServicesPage() {
    const treatments: Treatment[] = [
      {
        id: "consultation",
        title: "Skin Consultation",
        icon: "🔍",
        shortDescription: "Comprehensive skin analysis and personalized treatment plans",
        fullDescription: "A thorough examination of your skin type, concerns, and goals. We create a customized treatment plan using advanced diagnostic tools and our expertise to address your unique skin needs.",
        duration: "45-60 minutes",
        sessions: "Initial consultation",
        priceRange: "₹1,500 - ₹2,500",
        benefits: [
          "Complete skin analysis",
          "Personalized treatment plan",
          "Lifestyle recommendations",
          "Progress tracking"
        ],
        process: [
          "Detailed medical history review",
          "Skin examination and analysis",
          "Digital photography for tracking",
          "Customized treatment recommendations"
        ],
        suitableFor: ["All skin types", "All ages", "New patients", "Follow-up visits"]
      },
      {
        id: "acne",
        title: "Acne Treatment",
        icon: "💊",
        shortDescription: "Advanced treatments for all types of acne conditions",
        fullDescription: "Comprehensive acne treatment combining medical-grade products, advanced procedures, and lifestyle counseling to clear your skin and prevent future breakouts.",
        duration: "30-45 minutes per session",
        sessions: "4-8 sessions (varies by severity)",
        priceRange: "₹3,000 - ₹8,000 per session",
        benefits: [
          "Clearer, healthier skin",
          "Reduced scarring",
          "Improved self-confidence",
          "Long-term acne control"
        ],
        process: [
          "Skin type and acne assessment",
          "Medical-grade cleansing",
          "Targeted treatment application",
          "Home care regimen prescription"
        ],
        suitableFor: ["Teenage acne", "Adult acne", "Hormonal acne", "Acne scarring"]
      },
      {
        id: "anti-aging",
        title: "Anti-Aging Treatments",
        icon: "✨",
        shortDescription: "Rejuvenate your skin with cutting-edge cosmetic procedures",
        fullDescription: "Advanced anti-aging treatments that reduce wrinkles, improve skin texture, and restore youthful appearance using the latest dermatological techniques.",
        duration: "45-90 minutes per session",
        sessions: "3-6 sessions (maintenance every 6 months)",
        priceRange: "₹5,000 - ₹15,000 per session",
        benefits: [
          "Reduced fine lines and wrinkles",
          "Improved skin elasticity",
          "Enhanced skin texture",
          "Youthful, radiant appearance"
        ],
        process: [
          "Skin assessment and goal setting",
          "Custom treatment selection",
          "Professional application",
          "Post-treatment care instructions"
        ],
        suitableFor: ["Fine lines", "Wrinkles", "Skin laxity", "Age spots", "Sun damage"]
      },
      {
        id: "laser",
        title: "Laser Therapy",
        icon: "⚡",
        shortDescription: "State-of-the-art laser treatments for various skin concerns",
        fullDescription: "Advanced laser technology for hair removal, pigmentation treatment, vascular lesions, and skin rejuvenation with minimal downtime.",
        duration: "30-60 minutes per session",
        sessions: "4-8 sessions (depending on treatment)",
        priceRange: "₹4,000 - ₹12,000 per session",
        benefits: [
          "Precise, targeted treatment",
          "Minimal discomfort",
          "Quick recovery time",
          "Long-lasting results"
        ],
        process: [
          "Consultation and treatment planning",
          "Skin preparation",
          "Laser treatment application",
          "Post-treatment care and follow-up"
        ],
        suitableFor: ["Unwanted hair", "Pigmentation", "Vascular lesions", "Skin rejuvenation"]
      },
      {
        id: "chemical-peel",
        title: "Chemical Peels",
        icon: "🧴",
        shortDescription: "Professional chemical peels for skin renewal and rejuvenation",
        fullDescription: "Medical-grade chemical peels that exfoliate dead skin cells, stimulate collagen production, and improve skin texture and tone.",
        duration: "30-45 minutes per session",
        sessions: "4-6 sessions (every 2-4 weeks)",
        priceRange: "₹3,500 - ₹7,000 per session",
        benefits: [
          "Improved skin texture",
          "Reduced pigmentation",
          "Minimized pores",
          "Brighter, more even skin tone"
        ],
        process: [
          "Skin analysis and peel selection",
          "Pre-treatment preparation",
          "Controlled application of peel solution",
          "Neutralization and post-treatment care"
        ],
        suitableFor: ["Uneven skin tone", "Acne scars", "Fine lines", "Sun damage", "Dull skin"]
      },
      {
        id: "dermapen",
        title: "Dermapen Microneedling",
        icon: "📌",
        shortDescription: "Advanced microneedling for skin rejuvenation and scar reduction",
        fullDescription: "State-of-the-art microneedling treatment that creates micro-channels in the skin to stimulate collagen production and improve skin texture.",
        duration: "45-60 minutes per session",
        sessions: "3-6 sessions (every 4-6 weeks)",
        priceRange: "₹6,000 - ₹10,000 per session",
        benefits: [
          "Increased collagen production",
          "Improved skin texture",
          "Reduced scar appearance",
          "Enhanced product absorption"
        ],
        process: [
          "Skin consultation and preparation",
          "Numbing cream application",
          "Microneedling treatment",
          "Soothing mask and post-care instructions"
        ],
        suitableFor: ["Acne scars", "Fine lines", "Enlarged pores", "Skin texture improvement"]
      }
    ];
  
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
              Comprehensive dermatological care using the latest technology and techniques.
              From consultation to advanced treatments, we provide personalized solutions for all your skin concerns.
            </p>
          </div>
        </section>
  
        {/* Services Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {treatments.map((treatment) => (
                <div key={treatment.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
                  {/* Card Header */}
                  <div className="bg-blue-600 text-white p-6">
                    <div className="text-4xl mb-3">{treatment.icon}</div>
                    <h3 className="text-2xl font-bold">{treatment.title}</h3>
                    <p className="text-blue-100 mt-2">{treatment.shortDescription}</p>
                  </div>
  
                  {/* Card Content */}
                  <div className="p-6">
                    <div className="space-y-4">
                      {/* Duration & Sessions */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-semibold text-gray-900">Duration:</span>
                          <p className="text-gray-600">{treatment.duration}</p>
                        </div>
                        <div>
                          <span className="font-semibold text-gray-900">Sessions:</span>
                          <p className="text-gray-600">{treatment.sessions}</p>
                        </div>
                      </div>
  
                      {/* Price Range */}
                      <div>
                        <span className="font-semibold text-gray-900">Price Range:</span>
                        <p className="text-2xl font-bold text-blue-600 mt-1">{treatment.priceRange}</p>
                      </div>
  
                      {/* Benefits */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Key Benefits:</h4>
                        <ul className="space-y-1">
                          {treatment.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-center text-sm text-gray-700">
                              <span className="text-green-500 mr-2">✓</span>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
  
                      {/* CTA Button */}
                      <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors mt-6">
                        Book Consultation
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
  
        {/* Detailed Service Information */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Treatment Details</h2>
            
            <div className="space-y-16">
              {treatments.map((treatment) => (
                <div key={treatment.id} className="border-b border-gray-200 pb-16 last:border-b-0">
                  <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Treatment Info */}
                    <div>
                      <div className="flex items-center mb-6">
                        <span className="text-4xl mr-4">{treatment.icon}</span>
                        <h3 className="text-3xl font-bold text-gray-900">{treatment.title}</h3>
                      </div>
                      
                      <p className="text-gray-700 text-lg leading-relaxed mb-6">
                        {treatment.fullDescription}
                      </p>
  
                      {/* Process */}
                      <div className="mb-6">
                        <h4 className="text-xl font-semibold text-gray-900 mb-3">Treatment Process:</h4>
                        <ol className="space-y-2">
                          {treatment.process.map((step, index) => (
                            <li key={index} className="flex items-start text-gray-700">
                              <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5 flex-shrink-0">
                                {index + 1}
                              </span>
                              {step}
                            </li>
                          ))}
                        </ol>
                      </div>
  
                      {/* Suitable For */}
                      <div>
                        <h4 className="text-xl font-semibold text-gray-900 mb-3">Suitable For:</h4>
                        <div className="flex flex-wrap gap-2">
                          {treatment.suitableFor.map((item, index) => (
                            <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
  
                    {/* Treatment Image Placeholder */}
                    <div className="bg-gray-100 rounded-lg h-80 flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <div className="text-6xl mb-4">{treatment.icon}</div>
                        <p className="text-lg">Treatment Image</p>
                        <p className="text-sm">(Add before/after photos here)</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
  
        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Start Your Treatment?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Book a consultation today to discuss your skin concerns and create a personalized treatment plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors">
                📞 Call Now: (+91) 8073273060
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-blue-600 transition-colors">
                📧 Schedule Online
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }