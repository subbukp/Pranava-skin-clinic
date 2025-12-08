// This creates the /about route
interface Achievement {
    year: string;
    title: string;
    description: string;
  }
  
  interface Qualification {
    degree: string;
    institution: string;
    year: string;
  }
  
  export default function AboutPage() {
    const achievements: Achievement[] = [
      {
        year: "2023",
        title: "Best Dermatologist Award",
        description: "Recognized for excellence in patient care and innovative treatments"
      },
      {
        year: "2022",
        title: "Advanced Laser Certification",
        description: "Completed specialized training in cosmetic laser procedures"
      },
      {
        year: "2021",
        title: "Research Publication",
        description: "Published study on acne treatment efficacy in leading medical journal"
      }
    ];
  
    const qualifications: Qualification[] = [
      {
        degree: "MD Dermatology",
        institution: "AIIMS Delhi",
        year: "2018"
      },
      {
        degree: "MBBS",
        institution: "Christian Medical College, Vellore",
        year: "2014"
      },
      {
        degree: "Board Certification",
        institution: "Indian Association of Dermatologists",
        year: "2019"
      }
    ];
  
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6">About Dr. Nagalakshmi</h1>
              <p className="text-xl opacity-90 leading-relaxed">
                Dedicated dermatologist with over 5 years of experience in providing 
                exceptional skin care and cosmetic treatments.
              </p>
            </div>
          </div>
        </section>
  
        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Doctor's Story */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">My Journey in Dermatology</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Dr. Nagalakshmi's passion for dermatology began during her medical studies at 
                  Christian Medical College, Vellore, where she witnessed the transformative 
                  power of proper skin care on patients' confidence and quality of life.
                </p>
                <p>
                  After completing her MD in Dermatology from AIIMS Delhi, she has dedicated 
                  her career to staying at the forefront of dermatological advancements, 
                  combining traditional wisdom with cutting-edge technology.
                </p>
                <p>
                  Her approach focuses on personalized care, understanding that each patient's 
                  skin is unique and requires tailored solutions. Whether it's treating acne, 
                  anti-aging concerns, or cosmetic enhancements, Dr. Nagalakshmi believes in 
                  holistic treatment plans that address both medical and aesthetic needs.
                </p>
              </div>
            </div>
  
            {/* Placeholder for Doctor's Photo */}
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-6xl mb-4">👩‍⚕️</div>
                <p className="text-lg">Dr. Nagalakshmi's Photo</p>
                <p className="text-sm">(Add professional photo here)</p>
              </div>
            </div>
          </div>
  
          {/* Qualifications */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Qualifications & Education</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {qualifications.map((qual, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-lg text-center">
                  <div className="text-blue-600 text-2xl mb-4">🎓</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{qual.degree}</h3>
                  <p className="text-gray-600 mb-2">{qual.institution}</p>
                  <p className="text-sm text-blue-600 font-medium">{qual.year}</p>
                </div>
              ))}
            </div>
          </section>
  
          {/* Achievements */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Professional Achievements</h2>
            <div className="space-y-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                        {achievement.year.slice(-2)}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                      <p className="text-gray-600 mb-2">{achievement.description}</p>
                      <p className="text-sm text-blue-600 font-medium">{achievement.year}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
  
          {/* Approach & Philosophy */}
          <section className="bg-white p-12 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-black text-center mb-8">My Approach to Patient Care</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl mb-4">🔬</div>
                <h3 className="text-xl text-black font-bold mb-2">Evidence-Based</h3>
                <p className="text-gray-600">Using proven medical research and latest techniques</p>
              </div>
              <div>
                <div className="text-4xl mb-4">👥</div>
                <h3 className="text-xl text-black font-bold mb-2">Patient-Centered</h3>
                <p className="text-gray-600">Your goals and concerns guide our treatment approach</p>
              </div>
              <div>
                <div className="text-4xl mb-4">💡</div>
                <h3 className="text-xl text-black font-bold mb-2">Innovative</h3>
                <p className="text-gray-600">Incorporating latest technology and treatment methods</p>
              </div>
              <div>
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl text-black font-bold mb-2">Compassionate</h3>
                <p className="text-gray-600">Caring for you with empathy and understanding</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }