import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Star, Award, CheckCircle, Users, Globe, PenTool, Calendar, User, ArrowRight, Heart, Shield, Zap, Target } from 'lucide-react';

// Types
interface Blog {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
}

interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  description: string;
}

// Mock Data
const initialBlogs: Blog[] = [
  {
    id: 1,
    title: "Understanding PCD Pharma Franchise Model",
    excerpt: "Learn about the profitable PCD Pharma franchise business model and how it can transform your career in the pharmaceutical industry.",
    content: "The PCD (Propaganda Cum Distribution) Pharma franchise model has revolutionized the pharmaceutical industry in India. This business model allows entrepreneurs to start their own pharmaceutical business with minimal investment...",
    author: "Dr. Rajesh Kumar",
    date: "2026-01-15",
    category: "Business",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800"
  },
  {
    id: 2,
    title: "Quality Standards in Pharmaceutical Manufacturing",
    excerpt: "Discover the importance of ISO, GMP, and WHO certifications in ensuring safe and effective pharmaceutical products.",
    content: "Quality is paramount in the pharmaceutical industry. Our manufacturing facilities adhere to the strictest international standards including ISO 9001:2015, WHO-GMP, and other regulatory requirements...",
    author: "Priya Sharma",
    date: "2026-01-10",
    category: "Quality",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800"
  },
  {
    id: 3,
    title: "Latest Trends in Healthcare Industry 2026",
    excerpt: "Explore the emerging trends and innovations shaping the future of healthcare and pharmaceuticals.",
    content: "The healthcare industry is witnessing unprecedented growth and innovation. From digital health solutions to personalized medicine, 2026 promises to be a transformative year...",
    author: "Amit Patel",
    date: "2026-01-05",
    category: "Industry",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800"
  }
];

const products: Product[] = [
  { id: 1, name: "VitaGuard-M", category: "Tablets", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400", description: "Advanced multivitamin formulation" },
  { id: 2, name: "CardioMax", category: "Cardiac", image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=400", description: "Cardiovascular health support" },
  { id: 3, name: "ImmunoBoost", category: "Immunity", image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400", description: "Immune system enhancer" },
  { id: 4, name: "DermaCare Plus", category: "Dermatology", image: "https://images.unsplash.com/photo-1556228720-1987594a8b41?w=400", description: "Advanced skin care solution" },
  { id: 5, name: "NeuroVita", category: "Neurology", image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400", description: "Nervous system support" },
  { id: 6, name: "GastroRelief", category: "Gastro", image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400", description: "Digestive health formula" },
];

// Header Component
const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/products', label: 'Products' },
    { path: '/services', label: 'Services' },
    { path: '/manufacturing', label: 'Manufacturing' },
    { path: '/quality', label: 'Quality' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/blog', label: 'Blog' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">V</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient">VitaCore</h1>
              <p className="text-xs text-gray-500">Pharmaceuticals</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Contact Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:+919876543210" className="flex items-center space-x-2 text-teal-600 font-semibold">
              <Phone size={18} />
              <span>+91 98765 43210</span>
            </a>
            <Link to="/contact" className="btn-primary">
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="lg:hidden py-4 border-t">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <a href="tel:+919876543210" className="flex items-center space-x-2 text-teal-600 font-semibold py-2">
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

// Footer Component
const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">VitaCore</h3>
                <p className="text-xs text-gray-400">Pharmaceuticals</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Leading PCD Pharma Franchise Company committed to delivering high-quality pharmaceutical products across India.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition">
                <Star size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition">
                <Award size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition">
                <Heart size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-teal-400 transition">About Us</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-teal-400 transition">Products</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-teal-400 transition">Services</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-teal-400 transition">Blog</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-teal-400 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Product Range</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">Tablets & Capsules</li>
              <li className="text-gray-400">Syrups & Drops</li>
              <li className="text-gray-400">Injections</li>
              <li className="text-gray-400">Ayurvedic Products</li>
              <li className="text-gray-400">Dermatology Range</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-teal-400 mt-1" />
                <span className="text-gray-400">Plot No. 45, Industrial Area Phase-2, Chandigarh, Punjab 160002, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-teal-400" />
                <span className="text-gray-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-teal-400" />
                <span className="text-gray-400">info@vitacorepharma.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2026 VitaCore Pharmaceuticals Pvt. Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Home Page Component
const HomePage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Welcome to <span className="text-orange-400">VitaCore</span> Pharmaceuticals
              </h1>
              <p className="text-xl mb-8 opacity-90">
                Leading PCD Pharma Franchise Company offering ISO & GMP certified high-quality pharmaceutical products across India.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="btn-secondary">
                  Explore Products
                </Link>
                <Link to="/contact" className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800"
                alt="Pharmaceutical Lab"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-600 mb-2">1250+</div>
              <div className="text-gray-600">Products</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-600 mb-2">500+</div>
              <div className="text-gray-600">Franchise Partners</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-600 mb-2">25+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-600 mb-2">100%</div>
              <div className="text-gray-600">Quality Assurance</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1576091160550-217358c7e618?w=800"
                alt="About VitaCore"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <h2 className="section-title mb-6">About VitaCore Pharmaceuticals</h2>
              <p className="text-gray-600 mb-6">
                VitaCore Pharmaceuticals is a Chandigarh-based leading PCD Pharma Franchise Company specializing in high-quality and reliable drug formulations. Our company is a trusted ISO and GMP certified Pharmaceuticals Company offering a wide range of Pharma Tablets, Capsules, Syrups, Ayurvedic-Herbal Range, Injections, and more.
              </p>
              <p className="text-gray-600 mb-8">
                We deploy the best skilled and experienced workforce at each successive level of Research & Development, Quality Management, Production, Packaging, and Logistics.
              </p>
              <Link to="/about" className="btn-primary inline-flex items-center space-x-2">
                <span>Learn More</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Product Range</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              We offer over 1250+ GMP-ISO approved products with optimal solutions to customer requirements.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 6).map((product) => (
              <div key={product.id} className="card">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <span className="text-sm text-teal-600 font-semibold">{product.category}</span>
                  <h3 className="text-xl font-bold mt-2 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products" className="btn-primary">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Services</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Comprehensive pharmaceutical solutions tailored to your business needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-teal-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">PCD Pharma Franchise</h3>
              <p className="text-gray-600 mb-6">Start your own pharmaceutical business with our comprehensive franchise support and quality products.</p>
              <Link to="/services" className="text-teal-600 font-semibold inline-flex items-center">
                Learn More <ChevronRight size={16} />
              </Link>
            </div>
            <div className="card p-8 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Third Party Manufacturing</h3>
              <p className="text-gray-600 mb-6">World-class manufacturing facilities with latest technology for bulk production at economic rates.</p>
              <Link to="/manufacturing" className="text-orange-600 font-semibold inline-flex items-center">
                Learn More <ChevronRight size={16} />
              </Link>
            </div>
            <div className="card p-8 text-center">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-cyan-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Quality Assurance</h3>
              <p className="text-gray-600 mb-6">ISO, WHO & GMP certified facilities ensuring 100% quality in every product we deliver.</p>
              <Link to="/quality" className="text-cyan-600 font-semibold inline-flex items-center">
                Learn More <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 gradient-bg text-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose VitaCore?</h2>
            <p className="opacity-90 max-w-2xl mx-auto">
              Trusted by 500+ franchise partners across India for our commitment to quality and excellence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <CheckCircle size={48} className="mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-semibold mb-2">ISO & GMP Certified</h3>
              <p className="opacity-80">International quality standards</p>
            </div>
            <div className="text-center">
              <Zap size={48} className="mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-semibold mb-2">Latest Technology</h3>
              <p className="opacity-80">Modern manufacturing facilities</p>
            </div>
            <div className="text-center">
              <Heart size={48} className="mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-semibold mb-2">100% Quality</h3>
              <p className="opacity-80">Rigorous quality control</p>
            </div>
            <div className="text-center">
              <Globe size={48} className="mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-semibold mb-2">Pan India Network</h3>
              <p className="opacity-80">Wide distribution reach</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Pharma Business?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Join our network of successful franchise partners and build a profitable pharmaceutical business with VitaCore.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-secondary">
              Get Started Today
            </Link>
            <a href="tel:+919876543210" className="flex items-center space-x-2 bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              <Phone size={18} />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

// About Page Component
const AboutPage: React.FC = () => {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">About VitaCore Pharmaceuticals</h1>
          <p className="text-xl opacity-90">Building trust through quality and innovation since 2001</p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800"
                alt="VitaCore Facility"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <h2 className="section-title mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                VitaCore Pharmaceuticals Pvt. Ltd. is a Chandigarh-based Pharmaceuticals Company specialized in Manufacturing, marketing, and distributing quality drug portfolio. Headed by our Managing Director, we have come a long way of success building credibility in the Indian Pharmaceuticals sector.
              </p>
              <p className="text-gray-600 mb-4">
                The company is following the norms and standards of ISO 9001:2015 certifications and has a wide range of quality drugs range. The Pharma products we produce are approved under the DCGI certifications.
              </p>
              <p className="text-gray-600 mb-6">
                We have the best team of quality control experts and clinical scientists who devote serious efforts to make our every medicine safe and more effective.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-teal-50 p-4 rounded-lg">
                  <div className="text-3xl font-bold text-teal-600">25+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="text-3xl font-bold text-orange-600">1250+</div>
                  <div className="text-gray-600">Products</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-8">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-6">
                <Target className="text-teal-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To establish a global reputation as a leading supplier of high-quality herbal and pharmaceutical products. Develop global markets with a thorough and long-term strategy while adhering to the highest ethical standards.
              </p>
            </div>
            <div className="card p-8">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <Star className="text-orange-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600">
                Revolutionize the Pharma industry by simplifying business models and bringing authentic and effective medications to every corner of India and beyond.
              </p>
            </div>
            <div className="card p-8">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-6">
                <Award className="text-cyan-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Why Choose Us</h3>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center space-x-2"><CheckCircle size={16} className="text-teal-600" /><span>100% Quality Assurance</span></li>
                <li className="flex items-center space-x-2"><CheckCircle size={16} className="text-teal-600" /><span>ISO, WHO & GMP Certified</span></li>
                <li className="flex items-center space-x-2"><CheckCircle size={16} className="text-teal-600" /><span>Advanced Technology</span></li>
                <li className="flex items-center space-x-2"><CheckCircle size={16} className="text-teal-600" /><span>24/7 Support</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="card p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400"
                  alt="Founder"
                  className="w-32 h-32 rounded-full object-cover shadow-lg"
                />
                <div>
                  <h3 className="text-2xl font-bold mb-4">Founder's Message</h3>
                  <p className="text-gray-600 mb-4">
                    "VitaCore Pharmaceuticals is committed to innovation and endeavors to manufacture and supply medicine that improves the quality of life of patients. Our presence in the pharmaceutical industry is well planned and deliberate."
                  </p>
                  <p className="text-gray-600 mb-4">
                    "Over the years we have gained trust and respect through good dealing, professional ethics, and our dedication to focus on quality. We are lucky to have a team of hard-working, qualified and excellent professionals."
                  </p>
                  <p className="font-semibold text-teal-600">- Rajesh Kumar, Managing Director</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Products Page Component
const ProductsPage: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Tablets', 'Cardiac', 'Immunity', 'Dermatology', 'Neurology', 'Gastro'];

  const filteredProducts = filter === 'All' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-xl opacity-90">1250+ GMP-ISO approved pharmaceutical products</p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container">
          {/* Filter */}
          <div className="flex flex-wrap gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  filter === cat
                    ? 'bg-teal-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="card">
                <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <span className="text-sm text-teal-600 font-semibold bg-teal-50 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <h3 className="text-xl font-bold mt-3 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <button className="btn-primary w-full">Enquire Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Need Custom Products?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            We offer customized packaging and formulation solutions to meet your specific requirements.
          </p>
          <Link to="/contact" className="btn-primary">Contact Us Today</Link>
        </div>
      </section>
    </div>
  );
};

// Services Page Component
const ServicesPage: React.FC = () => {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-xl opacity-90">Comprehensive pharmaceutical solutions for your business</p>
        </div>
      </section>

      {/* PCD Franchise */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-6">PCD Pharma Franchise</h2>
              <p className="text-gray-600 mb-6">
                Start your own pharmaceutical business with VitaCore's comprehensive PCD (Propaganda Cum Distribution) franchise program. We provide everything you need to succeed in the pharmaceutical industry.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="text-teal-600 mt-1" size={20} />
                  <span className="text-gray-600">Exclusive monopoly rights in your territory</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="text-teal-600 mt-1" size={20} />
                  <span className="text-gray-600">1250+ quality pharmaceutical products</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="text-teal-600 mt-1" size={20} />
                  <span className="text-gray-600">Marketing and promotional support</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="text-teal-600 mt-1" size={20} />
                  <span className="text-gray-600">Timely delivery and logistics support</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="text-teal-600 mt-1" size={20} />
                  <span className="text-gray-600">Competitive pricing and good margins</span>
                </li>
              </ul>
              <Link to="/contact" className="btn-primary">Apply for Franchise</Link>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800"
                alt="PCD Franchise"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Franchise Benefits</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-8">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-6">
                <Award className="text-teal-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Quality Products</h3>
              <p className="text-gray-600">Access to 1250+ ISO & GMP certified pharmaceutical products across all therapeutic segments.</p>
            </div>
            <div className="card p-8">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <Globe className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Wide Network</h3>
              <p className="text-gray-600">Benefit from our established distribution network and brand reputation across India.</p>
            </div>
            <div className="card p-8">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-6">
                <Users className="text-cyan-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Expert Support</h3>
              <p className="text-gray-600">Dedicated support team for marketing, training, and business development assistance.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Manufacturing Page Component
const ManufacturingPage: React.FC = () => {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Manufacturing</h1>
          <p className="text-xl opacity-90">World-class pharmaceutical manufacturing facilities</p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-6">Third Party Manufacturing</h2>
              <p className="text-gray-600 mb-6">
                VitaCore Pharmaceuticals offers comprehensive third-party manufacturing services with state-of-the-art facilities located in Himachal Pradesh. Our Schedule M certified units serve bulk production at economic rates.
              </p>
              <p className="text-gray-600 mb-6">
                We are dedicated to bringing a product portfolio that meets current quality-centric needs via a patient-centric approach. Hygienic and well-ventilated spaces are assigned as per GMP standards.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-teal-50 p-4 rounded-lg">
                  <div className="text-3xl font-bold text-teal-600">50K+</div>
                  <div className="text-gray-600">Sq. Ft. Facility</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="text-3xl font-bold text-orange-600">100%</div>
                  <div className="text-gray-600">Quality Tested</div>
                </div>
              </div>
              <Link to="/contact" className="btn-primary">Get Manufacturing Quote</Link>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800"
                alt="Manufacturing Facility"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Manufacturing Capabilities</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-6 text-center">
              <h3 className="font-bold text-lg mb-2">Tablets</h3>
              <p className="text-gray-600 text-sm">Various formulations including SR, ER, and regular tablets</p>
            </div>
            <div className="card p-6 text-center">
              <h3 className="font-bold text-lg mb-2">Capsules</h3>
              <p className="text-gray-600 text-sm">Hard gelatin and vegetarian capsules</p>
            </div>
            <div className="card p-6 text-center">
              <h3 className="font-bold text-lg mb-2">Syrups</h3>
              <p className="text-gray-600 text-sm">Liquid orals in various flavors and formulations</p>
            </div>
            <div className="card p-6 text-center">
              <h3 className="font-bold text-lg mb-2">Injections</h3>
              <p className="text-gray-600 text-sm">Sterile injectables in vials and ampoules</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Manufacturing Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
              <h3 className="font-bold mb-2">Raw Material</h3>
              <p className="text-gray-600 text-sm">Quality tested raw materials from certified suppliers</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
              <h3 className="font-bold mb-2">Production</h3>
              <p className="text-gray-600 text-sm">Manufacturing in GMP certified facilities</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
              <h3 className="font-bold mb-2">Quality Check</h3>
              <p className="text-gray-600 text-sm">Rigorous quality testing at every stage</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">4</div>
              <h3 className="font-bold mb-2">Packaging</h3>
              <p className="text-gray-600 text-sm">Secure packaging for safe delivery</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Quality Page Component
const QualityPage: React.FC = () => {
  const certifications = [
    { name: 'ISO 9001:2015', desc: 'Quality Management System', icon: '🏆' },
    { name: 'WHO-GMP', desc: 'Good Manufacturing Practices', icon: '✅' },
    { name: 'DCGI Approved', desc: 'Drug Controller General of India', icon: '🔬' },
    { name: 'Schedule M', desc: 'Manufacturing Standards', icon: '📋' },
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Quality & Certifications</h1>
          <p className="text-xl opacity-90">Committed to international quality standards</p>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Certifications</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              VitaCore Pharmaceuticals maintains the highest quality standards with internationally recognized certifications.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className="card p-8 text-center">
                <div className="text-5xl mb-4">{cert.icon}</div>
                <h3 className="text-xl font-bold mb-2">{cert.name}</h3>
                <p className="text-gray-600">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Process */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-6">Quality Assurance Process</h2>
              <p className="text-gray-600 mb-6">
                Our quality control team ensures that every product meets the highest standards before it reaches our customers. We have implemented a comprehensive quality management system.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="text-teal-600 mt-1" size={20} />
                  <span className="text-gray-600">Raw material testing and verification</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="text-teal-600 mt-1" size={20} />
                  <span className="text-gray-600">In-process quality checks during manufacturing</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="text-teal-600 mt-1" size={20} />
                  <span className="text-gray-600">Finished product testing in our QC lab</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="text-teal-600 mt-1" size={20} />
                  <span className="text-gray-600">Stability studies and shelf-life testing</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="text-teal-600 mt-1" size={20} />
                  <span className="text-gray-600">Regular audits and compliance checks</span>
                </li>
              </ul>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800"
                alt="Quality Lab"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-16 gradient-bg text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-8">Our Quality Commitment</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <Shield size={48} className="mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">100% Tested</h3>
              <p className="opacity-90">Every batch undergoes rigorous testing</p>
            </div>
            <div>
              <Award size={48} className="mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Certified</h3>
              <p className="opacity-90">International quality certifications</p>
            </div>
            <div>
              <Heart size={48} className="mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Patient Safety</h3>
              <p className="opacity-90">Safety is our top priority</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Gallery Page Component
const GalleryPage: React.FC = () => {
  const galleryImages = [
    'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=600',
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600',
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600',
    'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600',
    'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600',
    'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600',
    'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600',
    'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600',
    'https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=600',
    'https://images.unsplash.com/photo-1576091160550-217358c7e618?w=600',
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Gallery</h1>
          <p className="text-xl opacity-90">Explore our world-class facilities</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div key={index} className="card overflow-hidden group">
                <div className="overflow-hidden">
                  <img
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Info */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Facilities</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="text-4xl font-bold text-teal-600 mb-2">50,000+</div>
              <div className="text-gray-600">Square Feet Manufacturing Area</div>
            </div>
            <div className="card p-8 text-center">
              <div className="text-4xl font-bold text-teal-600 mb-2">100+</div>
              <div className="text-gray-600">Skilled Professionals</div>
            </div>
            <div className="card p-8 text-center">
              <div className="text-4xl font-bold text-teal-600 mb-2">24/7</div>
              <div className="text-gray-600">Quality Monitoring</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Blog Page Component
const BlogPage: React.FC<{ blogs: Blog[]; setBlogs: React.Dispatch<React.SetStateAction<Blog[]>> }> = ({ blogs, setBlogs }) => {
  const [showForm, setShowForm] = useState(false);
  const [newBlog, setNewBlog] = useState({ title: '', content: '', author: '', category: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const blog: Blog = {
      id: blogs.length + 1,
      title: newBlog.title,
      excerpt: newBlog.content.substring(0, 150) + '...',
      content: newBlog.content,
      author: newBlog.author || 'Anonymous',
      date: new Date().toISOString().split('T')[0],
      category: newBlog.category || 'General',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800'
    };
    setBlogs([blog, ...blogs]);
    setNewBlog({ title: '', content: '', author: '', category: '' });
    setShowForm(false);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16">
        <div className="container">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">Blog</h1>
              <p className="text-xl opacity-90">Insights and updates from the pharmaceutical industry</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-secondary flex items-center space-x-2"
            >
              <PenTool size={18} />
              <span>Write Blog</span>
            </button>
          </div>
        </div>
      </section>

      {/* Write Blog Form */}
      {showForm && (
        <section className="py-16 bg-gray-50">
          <div className="container max-w-3xl">
            <div className="card p-8">
              <h2 className="text-2xl font-bold mb-6">Create New Blog Post</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Title</label>
                  <input
                    type="text"
                    value={newBlog.title}
                    onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                    className="form-input"
                    placeholder="Enter blog title"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Author Name</label>
                  <input
                    type="text"
                    value={newBlog.author}
                    onChange={(e) => setNewBlog({ ...newBlog, author: e.target.value })}
                    className="form-input"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Category</label>
                  <select
                    value={newBlog.category}
                    onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                    className="form-input"
                  >
                    <option value="">Select Category</option>
                    <option value="Business">Business</option>
                    <option value="Quality">Quality</option>
                    <option value="Industry">Industry</option>
                    <option value="Health">Health</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Content</label>
                  <textarea
                    value={newBlog.content}
                    onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                    className="form-input"
                    rows={8}
                    placeholder="Write your blog content..."
                    required
                  />
                </div>
                <div className="flex space-x-4">
                  <button type="submit" className="btn-primary">Publish Blog</button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div key={blog.id} className="blog-card">
                <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-teal-600 font-semibold bg-teal-50 px-3 py-1 rounded-full">
                      {blog.category}
                    </span>
                    <span className="text-sm text-gray-500 flex items-center">
                      <Calendar size={14} className="mr-1" />
                      {blog.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{blog.title}</h3>
                  <p className="text-gray-600 mb-4">{blog.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-600">{blog.author}</span>
                    </div>
                    <button className="text-teal-600 font-semibold text-sm flex items-center">
                      Read More <ArrowRight size={14} className="ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// Contact Page Component
const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl opacity-90">Get in touch with our team</p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="card p-8">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="form-input"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="form-input"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="form-input"
                    placeholder="Subject of your message"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-input"
                    rows={5}
                    placeholder="Your message..."
                    required
                  />
                </div>
                <button type="submit" className="btn-primary w-full">Send Message</button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <MapPin className="text-teal-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Our Address</h3>
                    <p className="text-gray-600">Plot No. 45, Industrial Area Phase-2, Chandigarh, Punjab 160002, India</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Phone className="text-teal-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <p className="text-gray-600">+91 98765 43210</p>
                    <p className="text-gray-600">+91 172 1234567</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Mail className="text-teal-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-gray-600">info@vitacorepharma.com</p>
                    <p className="text-gray-600">sales@vitacorepharma.com</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="card overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800"
                  alt="Location Map"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Offices</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-6">
              <h3 className="font-bold text-lg mb-2">Head Office</h3>
              <p className="text-gray-600">Chandigarh, Punjab</p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold text-lg mb-2">Manufacturing Unit</h3>
              <p className="text-gray-600">Himachal Pradesh</p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold text-lg mb-2">Regional Office</h3>
              <p className="text-gray-600">New Delhi</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Main App Component
const App: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);

  // Load blogs from localStorage on mount
  useEffect(() => {
    const savedBlogs = localStorage.getItem('vitacoreBlogs');
    if (savedBlogs) {
      setBlogs(JSON.parse(savedBlogs));
    }
  }, []);

  // Save blogs to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('vitacoreBlogs', JSON.stringify(blogs));
  }, [blogs]);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/manufacturing" element={<ManufacturingPage />} />
            <Route path="/quality" element={<QualityPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/blog" element={<BlogPage blogs={blogs} setBlogs={setBlogs} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
