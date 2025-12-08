'use client'; // This enables client-side features like forms

import { useState } from 'react';

// TypeScript interfaces for form data
interface ContactForm {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  //preferredTime: string;
}

interface ClinicInfo {
  title: string;
  icon: string;
  details: string[];
}

export default function ContactPage() {
  // Form state management
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    //preferredTime: 'morning'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      setSubmitMessage('Thank you! We\'ll contact you within 24 hours.');
      setIsSubmitting(false);
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
        //preferredTime: 'morning'
      });
    }, 2000);
  };

  // Clinic information data
  const clinicInfo: ClinicInfo[] = [
    {
      title: "Location",
      icon: "📍",
      details: [
        "Pranava Clinic",
        "123 Skin Care Street",
        "Medical District, Bangalore - 560001",
        "Karnataka, India"
      ]
    },
    {
      title: "Contact Details",
      icon: "📞",
      details: [
        "Phone: (+91) 8073273060",
        "Email: info@pranavaclinic.com",
        "Emergency: (+91) 8073273060"
      ]
    },
    {
      title: "Clinic Hours",
      icon: "🕐",
      details: [
        "Monday - Friday: 9:00 AM - 7:00 PM",
        "Saturday: 9:00 AM - 5:00 PM",
        "Sunday: Closed",
        "Emergency consultations available 24/7"
      ]
    },
    {
      title: "Appointment Booking",
      icon: "📅",
      details: [
        "Online booking available",
        "Same-day appointments",
        "Teleconsultation options",
        "Flexible scheduling"
      ]
    }
  ];

  const services = [
    "General Consultation",
    "Acne Treatment",
    "Anti-Aging Treatment",
    "Laser Therapy",
    "Chemical Peel",
    "Dermapen Microneedling",
    "Skin Analysis",
    "Follow-up Visit"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
            Ready to transform your skin? Get in touch with us today. 
            We're here to answer your questions and help you achieve your skin goals.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Book Your Consultation</h2>
            
            {submitMessage && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                {submitMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="placeholder-gray-400 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="placeholder-gray-400 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="placeholder-gray-400 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              {/* Service Selection */}
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                  Service Interested In
                </label>
                <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                >
                {/* “Placeholder” option */}
                <option value="" disabled className="text-gray-400">
                    Select a service
                </option>

                {services.map((service) => (
                    <option key={service} value={service} className="text-gray-900">
                    {service}
                    </option>
                ))}
                </select>

              </div>

              {/* Preferred Time 
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Time for Consultation
                </label>
                <div className="space-x-4">
                  {['morning', 'afternoon', 'evening'].map((time) => (
                    <label key={time} className="inline-flex items-center">
                      <input
                        type="radio"
                        name="preferredTime"
                        value={time}
                        checked={formData.preferredTime === time}
                        onChange={handleInputChange}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 capitalize">{time}</span>
                    </label>
                  ))}
                </div>
              </div>
                */}
              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us about your skin concerns or any questions you have..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : '📅 Book Consultation'}
              </button>
            </form>
          </div>

          {/* Clinic Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            {clinicInfo.map((info, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">{info.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{info.title}</h3>
                    <div className="space-y-1">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-700">{detail}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Map Placeholder */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">📍 Find Us</h3>
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  
                    <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.1083517331726!2d77.55927317527646!3d12.900753787408101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f3e13dc0157%3A0x4c2bf9eb505a7fbc!2sPranava%20skin%2C%20hair%20and%20aesthetics%20clinic!5e0!3m2!1sen!2sin!4v1765157694323!5m2!1sen!2sin"
    width="500"
    height="250"
    style={{ border: 0 }}
    loading="lazy"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
    />

                
                </div>
              </div>
            </div>

            {/* Quick Contact */}
            <div className="bg-blue-600 text-white p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">📞 Quick Contact</h3>
              <p className="mb-4">Need immediate assistance or have questions?</p>
              <div className="space-y-3">
                <a
                  href="tel:+918073273060"
                  className="block bg-white text-blue-600 py-3 px-4 rounded-lg font-semibold text-center hover:bg-gray-100 transition-colors"
                >
                  📞 Call Now: (+91) 8073273060
                </a>
                <a
                  href="mailto:info@pranavaclinic.com"
                  className="block border-2 border-white text-white py-3 px-4 rounded-lg font-semibold text-center hover:bg-white hover:text-blue-600 transition-colors"
                >
                  ✉️ Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Frequently Asked Questions</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How long does a consultation take?</h3>
              <p className="text-gray-700">Initial consultations typically take 45-60 minutes to allow for thorough skin analysis and discussion of your concerns.</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Do you accept insurance?</h3>
              <p className="text-gray-700">We don't accept insurance plans.</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">What should I bring to my appointment?</h3>
              <p className="text-gray-700">Please bring any previous medical records, current medications, and a list of questions or concerns you'd like to discuss.</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Can I book same-day appointments?</h3>
              <p className="text-gray-700">Yes, we often have same-day availability. Call us directly at (+91) 8073273060 to check current openings.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}