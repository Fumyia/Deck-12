import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, MessageCircle, Send, Clock } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save message to localStorage (in real app, this would be sent to API)
    const savedMessages = localStorage.getItem('contactMessages');
    const messages = savedMessages ? JSON.parse(savedMessages) : [];
    
    const newMessage = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      message: formData.message,
      date: new Date().toISOString().split('T')[0],
      status: 'new'
    };
    
    messages.unshift(newMessage);
    localStorage.setItem('contactMessages', JSON.stringify(messages));
    
    // Show success message
    alert('Message sent successfully! We\'ll get back to you soon.');
    
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900">
      {/* Header */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 text-9xl font-black text-purple-600 transform -rotate-12">CONTACT</div>
          <div className="absolute bottom-20 right-20 text-6xl font-black text-yellow-400 transform rotate-12">US</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-wider">
              Hit Us
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"> Up</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
              Got questions about our kicks? Need help with an order? We're here to help the skate community.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              Drop Us a Line
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors font-medium"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors font-medium"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors font-medium resize-none"
                  placeholder="Tell us what's on your mind..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors duration-300 flex items-center justify-center border-2 border-yellow-400"
              >
                <Send className="h-5 w-5 mr-2" />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info & Social */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
              <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
                Get in Touch
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-none flex items-center justify-center mr-4">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 uppercase tracking-wide">Address</h3>
                    <p className="text-gray-600 font-medium">123 Skate Plaza<br />Street City, SC 12345<br />United States</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-none flex items-center justify-center mr-4">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 uppercase tracking-wide">Phone</h3>
                    <p className="text-gray-600 font-medium">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-none flex items-center justify-center mr-4">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 uppercase tracking-wide">Email</h3>
                    <p className="text-gray-600 font-medium">info@deck12.com<br />support@deck12.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-none flex items-center justify-center mr-4">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 uppercase tracking-wide">Hours</h3>
                    <p className="text-gray-600 font-medium">Mon - Fri: 9AM - 6PM<br />Sat - Sun: 10AM - 4PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
              <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
                Follow the Culture
              </h2>
              <p className="text-gray-600 mb-6 font-medium">
                Stay connected with the latest drops, skate sessions, and street culture updates.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center p-4 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-none font-black uppercase tracking-wide hover:from-pink-600 hover:to-red-600 transition-colors">
                  <Instagram className="h-6 w-6 mr-2" />
                  Instagram
                </button>
                <button className="flex items-center justify-center p-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-none font-black uppercase tracking-wide hover:from-purple-600 hover:to-blue-600 transition-colors">
                  <MessageCircle className="h-6 w-6 mr-2" />
                  TikTok
                </button>
                <button className="flex items-center justify-center p-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-none font-black uppercase tracking-wide hover:from-blue-600 hover:to-cyan-600 transition-colors">
                  <MessageCircle className="h-6 w-6 mr-2" />
                  Twitter
                </button>
                <button className="flex items-center justify-center p-4 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-none font-black uppercase tracking-wide hover:from-red-600 hover:to-pink-600 transition-colors">
                  <MessageCircle className="h-6 w-6 mr-2" />
                  YouTube
                </button>
              </div>
            </div>

            {/* Quick Response */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-none shadow-2xl border-2 border-yellow-400">
              <h3 className="text-xl font-black mb-4 uppercase tracking-wide">Quick Response Guarantee</h3>
              <p className="font-medium">
                We typically respond to all messages within 24 hours during business days. For urgent matters, hit us up on social media for faster response times. By contacting us, you consent to us processing your personal data as described in our Privacy Policy.
              </p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-sm opacity-90">
                  <strong>Data Protection:</strong> Your personal information is processed in accordance with GDPR and our Privacy Policy. You have the right to access, rectify, or delete your data at any time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;