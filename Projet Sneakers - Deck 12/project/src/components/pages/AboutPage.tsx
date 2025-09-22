import React from 'react';
import { Award, Users, Globe, Heart } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Deck 12
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Founded on the passion for authentic sneaker culture, Deck 12 has been serving sneaker enthusiasts worldwide since 2018.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  What started as a small passion project in a garage has grown into one of the most trusted names in sneaker retail. Our founders, avid collectors themselves, saw a need for authentic, premium sneakers in the market.
                </p>
                <p>
                  Today, Deck 12 represents more than just shoes – we're a community of enthusiasts, athletes, and style-conscious individuals who share a love for quality footwear.
                </p>
                <p>
                  Every pair we sell is carefully authenticated and sourced directly from authorized retailers, ensuring you get only the genuine article.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://www.eutouring.com/bercy_skate_park_m14_DSC01018_lrg.JPG"
                alt="Sneaker collection"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core principles guide everything we do at Deck 12
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Authenticity</h3>
              <p className="text-gray-600">Every product is guaranteed authentic and sourced from authorized retailers.</p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Community</h3>
              <p className="text-gray-600">Building connections within the global sneaker community.</p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Global Reach</h3>
              <p className="text-gray-600">Serving customers worldwide with reliable shipping and service.</p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Passion</h3>
              <p className="text-gray-600">Driven by genuine love for sneaker culture and customer satisfaction.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600">
              The passionate individuals behind Deck 12
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <img
                src="/Shems_italie.jpg"
                alt="Shems Garchi"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold mb-2">Shems Garchi</h3>
              <p className="text-orange-500 font-medium mb-2">Co-Founder & CEO</p>
              <p className="text-gray-600 text-sm">Sneaker enthusiast for over 15 years with expertise in authentication and market trends.</p>
            </div>

            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop&crop=face"
                alt="Shems Garchi"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold mb-2">Valentin Cognito</h3>
              <p className="text-orange-500 font-medium mb-2">Co-Founder & Creative Director</p>
              <p className="text-gray-600 text-sm">Fashion industry veteran specializing in streetwear and urban culture.</p>
            </div>

            <div className="text-center">
              <img
                src="https://www.les-rdd.fr/wp-content/uploads/cultiver-resilience-femme-entrepreneure.jpeg"
                alt="Valentin Cognito"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold mb-2">Anne Onimous</h3>
              <p className="text-orange-500 font-medium mb-2">Head of Operations</p>
              <p className="text-gray-600 text-sm">Logistics expert ensuring every order reaches customers quickly and safely.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
};

export default AboutPage;