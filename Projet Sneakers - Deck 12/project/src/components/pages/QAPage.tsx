import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Truck, RotateCcw, Ruler, HelpCircle } from 'lucide-react';

const QAPage: React.FC = () => {
  const [openSection, setOpenSection] = useState<string | null>('delivery');

  const faqSections = [
    {
      id: 'delivery',
      title: 'Delivery',
      icon: <Truck className="h-6 w-6" />,
      questions: [
        {
          question: 'How long does shipping take?',
          answer: 'Standard shipping takes 3-5 business days within the US. Express shipping (1-2 days) and international shipping (7-14 days) are also available. We ship Monday through Friday.'
        },
        {
          question: 'Do you offer free shipping?',
          answer: 'Yes! We offer free standard shipping on all orders over $75 within the United States. For orders under $75, standard shipping is $8.99.'
        },
        {
          question: 'Can I track my order?',
          answer: 'Absolutely! Once your order ships, you\'ll receive a tracking number via email. You can also track your order in the "My Orders" section of your account.'
        },
        {
          question: 'Do you ship internationally?',
          answer: 'Yes, we ship to over 50 countries worldwide. International shipping costs and delivery times vary by location. Customs fees may apply and are the responsibility of the customer.'
        },
        {
          question: 'What if my package is lost or damaged?',
          answer: 'We\'ve got you covered! If your package is lost in transit or arrives damaged, contact us immediately. We\'ll work with the carrier to resolve the issue and get you a replacement ASAP.'
        }
      ]
    },
    {
      id: 'returns',
      title: 'Returns',
      icon: <RotateCcw className="h-6 w-6" />,
      questions: [
        {
          question: 'What is your return policy?',
          answer: 'We offer a 30-day return policy for unworn items in original condition with tags attached. Items must be returned in original packaging. Custom or personalized items cannot be returned.'
        },
        {
          question: 'How do I return an item?',
          answer: 'Log into your account, go to "My Orders," and select the item you want to return. Print the prepaid return label and drop off at any authorized shipping location. Returns are processed within 5-7 business days.'
        },
        {
          question: 'When will I get my refund?',
          answer: 'Refunds are processed within 5-7 business days after we receive your return. The refund will be credited to your original payment method. Bank processing times may vary.'
        },
        {
          question: 'Can I exchange an item?',
          answer: 'Currently, we don\'t offer direct exchanges. Please return the item for a refund and place a new order for the desired size or color. This ensures you get your new kicks as quickly as possible.'
        },
        {
          question: 'What if I wore the shoes and they don\'t fit?',
          answer: 'If you\'ve only worn them indoors briefly and they\'re still in like-new condition, we may accept the return. Contact our customer service team to discuss your specific situation.'
        }
      ]
    },
    {
      id: 'sizes',
      title: 'Sizes',
      icon: <Ruler className="h-6 w-6" />,
      questions: [
        {
          question: 'How do your sizes run?',
          answer: 'Our sneakers generally run true to size, but sizing can vary slightly between brands and styles. We recommend checking the specific product page for sizing notes and customer reviews.'
        },
        {
          question: 'Do you have a size guide?',
          answer: 'Yes! Each product page includes a detailed size chart. We also have a general size guide that shows conversions between US, UK, and EU sizes. When in doubt, measure your foot and compare to our charts.'
        },
        {
          question: 'What if I\'m between sizes?',
          answer: 'If you\'re between sizes, we generally recommend sizing up for a more comfortable fit, especially for skate shoes that need room for movement. Check customer reviews for specific style recommendations.'
        },
        {
          question: 'Do you carry wide or narrow widths?',
          answer: 'Most of our sneakers come in standard width (D for men, B for women). Some select styles are available in wide widths. Check the product page or contact us for specific width availability.'
        },
        {
          question: 'Can I get help choosing the right size?',
          answer: 'Absolutely! Our customer service team can help you find the perfect fit. Contact us with your measurements and preferred fit, and we\'ll recommend the best size for you.'
        }
      ]
    },
    {
      id: 'general',
      title: 'General Questions',
      icon: <HelpCircle className="h-6 w-6" />,
      questions: [
        {
          question: 'Are all your sneakers authentic?',
          answer: 'Yes, 100%! We only source our sneakers directly from authorized retailers and brand partners. Every pair is guaranteed authentic, and we stand behind our products with our authenticity guarantee.'
        },
        {
          question: 'Do you offer student discounts?',
          answer: 'Yes! Students get 10% off their first order with valid student ID verification. Sign up for our newsletter to get notified about special student promotions and exclusive drops.'
        },
        {
          question: 'How can I stay updated on new releases?',
          answer: 'Follow us on social media (@deck12official) and sign up for our newsletter to get first access to new drops, exclusive releases, and special promotions. We also send size restock notifications.'
        },
        {
          question: 'Do you have a physical store?',
          answer: 'Currently, we\'re online-only, but we pop up at skate events and competitions throughout the year. Follow our social media to see where we\'ll be next and come check out the latest kicks in person!'
        },
        {
          question: 'Can I cancel or modify my order?',
          answer: 'You can cancel or modify your order within 1 hour of placing it by contacting customer service. After that, orders are processed quickly and cannot be changed. You\'ll need to use our return process instead.'
        },
        {
          question: 'Do you offer gift cards?',
          answer: 'Yes! Digital gift cards are available in amounts from $25 to $500. They never expire and can be used for any purchase on our site. Perfect for the skater in your life who knows exactly what they want.'
        }
      ]
    }
  ];

  const toggleSection = (sectionId: string) => {
    setOpenSection(openSection === sectionId ? null : sectionId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900">
      {/* Header */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 text-9xl font-black text-purple-600 transform -rotate-12">Q&A</div>
          <div className="absolute bottom-20 right-20 text-6xl font-black text-yellow-400 transform rotate-12">HELP</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-wider">
              Got
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"> Questions?</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
              We've got answers! Check out our most frequently asked questions about orders, shipping, returns, and more.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Section Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {faqSections.map((section) => (
            <button
              key={section.id}
              onClick={() => toggleSection(section.id)}
              className={`p-4 rounded-none font-black uppercase tracking-wide transition-all duration-300 flex flex-col items-center ${
                openSection === section.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-2 border-yellow-400'
                  : 'bg-white text-gray-900 hover:bg-gray-100 border-2 border-purple-600'
              }`}
            >
              <div className="mb-2">
                {section.icon}
              </div>
              {section.title}
            </button>
          ))}
        </div>

        {/* FAQ Content */}
        {faqSections.map((section) => (
          <div
            key={section.id}
            className={`transition-all duration-500 overflow-hidden ${
              openSection === section.id ? 'max-h-none opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            {openSection === section.id && (
              <div className="bg-white rounded-none shadow-2xl border-2 border-purple-600 mb-8">
                <div className="p-8">
                  <div className="flex items-center mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-none flex items-center justify-center mr-4">
                      {section.icon}
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 uppercase tracking-wide">
                      {section.title}
                    </h2>
                  </div>
                  
                  <div className="space-y-6">
                    {section.questions.map((faq, index) => (
                      <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                        <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                          {faq.question}
                        </h3>
                        <p className="text-gray-600 leading-relaxed font-medium">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Contact CTA */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-none shadow-2xl border-2 border-yellow-400 text-center">
          <h3 className="text-2xl font-black mb-4 uppercase tracking-wide">
            Still Need Help?
          </h3>
          <p className="mb-6 font-medium">
            Can't find what you're looking for? Our customer service team is here to help with any questions about our kicks, orders, or anything else.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-8 py-3 rounded-none font-black uppercase tracking-wide hover:bg-gray-100 transition-colors">
              Contact Support
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-none font-black uppercase tracking-wide hover:bg-white hover:text-purple-600 transition-colors">
              Live Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QAPage;