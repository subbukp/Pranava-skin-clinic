'use client'; // For interactive features like lightbox

import { useState } from 'react';

// TypeScript interfaces
interface GalleryImage {
  id: string;
  category: string;
  title: string;
  beforeImage?: string;
  afterImage?: string;
  description: string;
  treatment: string;
  results: string;
  timeFrame: string;
}

interface GalleryCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  // Gallery categories
  const categories: GalleryCategory[] = [
    { id: 'all', name: 'All Results', description: 'Browse all before/after photos', icon: '📸' },
    { id: 'acne', name: 'Acne Treatment', description: 'Clear skin transformations', icon: '💊' },
    { id: 'anti-aging', name: 'Anti-Aging', description: 'Youthful skin restoration', icon: '✨' },
    { id: 'laser', name: 'Laser Therapy', description: 'Advanced laser treatments', icon: '⚡' },
    { id: 'peels', name: 'Chemical Peels', description: 'Skin renewal results', icon: '🧴' },
    { id: 'clinic', name: 'Clinic & Facilities', description: 'Our professional environment', icon: '🏥' }
  ];

  // Gallery images data
  const galleryImages: GalleryImage[] = [
    // Acne Treatment Results
    {
      id: 'acne-1',
      category: 'acne',
      title: 'Severe Acne Transformation',
      beforeImage: '🔴',
      afterImage: '🟢',
      description: 'Complete clearance of cystic acne with combination therapy',
      treatment: 'Medical Acne Treatment',
      results: '95% improvement in acne lesions',
      timeFrame: '3 months'
    },
    {
      id: 'acne-2',
      category: 'acne',
      title: 'Teenage Acne Resolution',
      beforeImage: '🔴',
      afterImage: '🟢',
      description: 'Hormonal acne treatment for clearer, confident skin',
      treatment: 'Teen Acne Program',
      results: 'Clear skin maintained for 6+ months',
      timeFrame: '4 months'
    },
    {
      id: 'acne-3',
      category: 'acne',
      title: 'Adult Acne Management',
      beforeImage: '🔴',
      afterImage: '🟢',
      description: 'Persistent adult acne successfully treated',
      treatment: 'Adult Acne Protocol',
      results: '80% reduction in breakouts',
      timeFrame: '2 months'
    },

    // Anti-Aging Results
    {
      id: 'aging-1',
      category: 'anti-aging',
      title: 'Wrinkle Reduction',
      beforeImage: '🟡',
      afterImage: '🟢',
      description: 'Dramatic improvement in forehead and crow\'s feet lines',
      treatment: 'Anti-Aging Treatment',
      results: '60% reduction in fine lines',
      timeFrame: '3 months'
    },
    {
      id: 'aging-2',
      category: 'anti-aging',
      title: 'Skin Tightening',
      beforeImage: '🟡',
      afterImage: '🟢',
      description: 'Improved skin elasticity and firmness',
      treatment: 'Collagen Stimulation',
      results: 'Visible skin tightening and lift',
      timeFrame: '2 months'
    },

    // Laser Therapy Results
    {
      id: 'laser-1',
      category: 'laser',
      title: 'Pigmentation Removal',
      beforeImage: '🟡',
      afterImage: '🟢',
      description: 'Complete removal of sun spots and melasma',
      treatment: 'Laser Pigmentation Treatment',
      results: '90% pigmentation clearance',
      timeFrame: '6 weeks'
    },
    {
      id: 'laser-2',
      category: 'laser',
      title: 'Scar Reduction',
      beforeImage: '🟡',
      afterImage: '🟢',
      description: 'Significant improvement in acne scar appearance',
      treatment: 'Laser Scar Revision',
      results: '70% scar texture improvement',
      timeFrame: '4 months'
    },

    // Chemical Peels Results
    {
      id: 'peel-1',
      category: 'peels',
      title: 'Skin Brightening',
      beforeImage: '🟡',
      afterImage: '🟢',
      description: 'Dramatic improvement in skin tone and brightness',
      treatment: 'Medical Chemical Peel',
      results: '3 shades brighter complexion',
      timeFrame: '6 weeks'
    },

    // Clinic Images
    {
      id: 'clinic-1',
      category: 'clinic',
      title: 'Treatment Room',
      description: 'State-of-the-art treatment facilities with latest equipment',
      treatment: 'Facility Tour',
      results: 'Professional medical environment',
      timeFrame: 'N/A'
    },
    {
      id: 'clinic-2',
      category: 'clinic',
      title: 'Consultation Area',
      description: 'Comfortable consultation space for patient discussions',
      treatment: 'Patient Experience',
      results: 'Welcoming atmosphere',
      timeFrame: 'N/A'
    },
    {
      id: 'clinic-3',
      category: 'clinic',
      title: 'Reception Area',
      description: 'Modern reception with friendly staff ready to assist',
      treatment: 'First Impressions',
      results: 'Professional welcome experience',
      timeFrame: 'N/A'
    }
  ];

  // Filter images based on selected category
  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  // Handle image click for lightbox
  const openLightbox = (image: GalleryImage) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Treatment Gallery</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
            See the transformative results our patients have achieved. 
            Real before and after photos showcasing our treatment effectiveness and your potential results.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-6 max-w-2xl mx-auto">
            {categories.find(cat => cat.id === selectedCategory)?.description}
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {filteredImages.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📷</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No Images Found</h3>
              <p className="text-gray-600">Try selecting a different category.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredImages.map((image) => (
                <div 
                  key={image.id} 
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
                  onClick={() => openLightbox(image)}
                >
                  {/* Image Placeholder */}
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                    {image.category === 'clinic' ? (
                      // Single image for clinic photos
                      <div className="text-center text-gray-500">
                        <div className="text-6xl mb-2">🏥</div>
                        <p className="text-sm">Clinic Photo</p>
                      </div>
                    ) : (
                      // Before/After comparison for treatment results
                      <div className="w-full h-full flex">
                        <div className="flex-1 bg-red-50 flex flex-col items-center justify-center p-4">
                          <div className="text-4xl mb-2">{image.beforeImage}</div>
                          <div className="text-xs text-red-600 font-semibold">BEFORE</div>
                        </div>
                        <div className="flex-1 bg-green-50 flex flex-col items-center justify-center p-4">
                          <div className="text-4xl mb-2">{image.afterImage}</div>
                          <div className="text-xs text-green-600 font-semibold">AFTER</div>
                        </div>
                      </div>
                    )}
                    
                    {/* Overlay with treatment info */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                      <h3 className="text-white font-bold text-lg">{image.title}</h3>
                      <p className="text-white/90 text-sm">{image.treatment}</p>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{image.title}</h3>
                    <p className="text-gray-600 mb-3">{image.description}</p>
                    
                    {image.category !== 'clinic' && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-semibold text-gray-900">Results:</span>
                          <span className="text-blue-600">{image.results}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="font-semibold text-gray-900">Time Frame:</span>
                          <span className="text-gray-600">{image.timeFrame}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Results Disclaimer */}
      <section className="py-12 bg-blue-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Important Notice</h3>
            <p className="text-gray-700 leading-relaxed">
              Individual results may vary. The photos shown are actual patient results, 
              but outcomes depend on various factors including skin type, treatment compliance, 
              and individual response to treatment. A consultation is necessary to determine 
              the most appropriate treatment plan for your specific needs.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready for Your Transformation?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            See these results in person. Book your consultation today and discover 
            what we can achieve together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors">
              📞 Book Consultation: (+91) 8073273060
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-blue-600 transition-colors">
              📧 Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={closeLightbox}>
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedImage.title}</h3>
                  <p className="text-gray-600">{selectedImage.description}</p>
                </div>
                <button 
                  onClick={closeLightbox}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Large Image Display */}
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                {selectedImage.category === 'clinic' ? (
                  <div className="text-center text-gray-500">
                    <div className="text-8xl mb-4">🏥</div>
                    <p className="text-xl">Clinic Image</p>
                  </div>
                ) : (
                  <div className="w-full h-full flex">
                    <div className="flex-1 bg-red-50 flex flex-col items-center justify-center p-8">
                      <div className="text-8xl mb-4">{selectedImage.beforeImage}</div>
                      <div className="text-lg text-red-600 font-bold">BEFORE</div>
                      <p className="text-sm text-gray-600 mt-2">Initial condition</p>
                    </div>
                    <div className="flex-1 bg-green-50 flex flex-col items-center justify-center p-8">
                      <div className="text-8xl mb-4">{selectedImage.afterImage}</div>
                      <div className="text-lg text-green-600 font-bold">AFTER</div>
                      <p className="text-sm text-gray-600 mt-2">{selectedImage.results}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Treatment Details */}
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-1">Treatment</h4>
                  <p className="text-blue-600">{selectedImage.treatment}</p>
                </div>
                {selectedImage.category !== 'clinic' && (
                  <>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-bold text-gray-900 mb-1">Results</h4>
                      <p className="text-green-600">{selectedImage.results}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-bold text-gray-900 mb-1">Time Frame</h4>
                      <p className="text-gray-600">{selectedImage.timeFrame}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}