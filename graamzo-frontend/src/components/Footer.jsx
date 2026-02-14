import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const founders = [
    { name: 'Sarvesh', role: 'Founder & CEO' },
    { name: 'Niraj', role: 'Co-Founder & CTO' },
    { name: 'Aditya', role: 'Co-Founder & CMO' },
    { name: 'Akash', role: 'Co-Founder & CFO' },
  ];

  return (
    <footer className="bg-secondary text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Us */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-primary">About Graamzo</h3>
            <p className="text-gray-300 mb-4">
              Graamzo brings authentic, handmade products directly from rural India to your doorstep.
              Every purchase supports "Bachat Gat" rural women artisans and their families.
            </p>
            <p className="text-accent italic font-medium">
              "Right from Roots"
            </p>
          </div>

          {/* Founders */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-primary">Our Founders</h3>
            <div className="space-y-3">
              {founders.map((founder, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div>
                    <p className="font-medium">{founder.name}</p>
                    <p className="text-sm text-gray-400">{founder.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-primary">Contact Us</h3>
            <div className="space-y-3">
              <a href="mailto:graamzo.org@gmail.com" className="flex items-center space-x-3 hover:text-primary transition-colors">
                <Mail size={18} />
                <span className="text-sm">graamzo.org@gmail.com</span>
              </a>
              <div className="flex items-center space-x-3">
                <Phone size={18} />
                <span className="text-sm">+91 9604820014</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={18} />
                <span className="text-sm">Rural India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">Our Story</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">Artisan Partners</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">Shipping Policy</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">Return Policy</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">Terms & Conditions</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Social Media */}
            <div className="flex space-x-6 mb-4 md:mb-0">
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Youtube size={24} />
              </a>
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} Graamzo. All rights reserved.
              </p>
              <p className="text-gray-400 text-xs mt-1">
                Made with ❤️ from Rural India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Stats Bar */}
      <div className="bg-primary/10 border-t border-primary/20">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">500+</div>
              <div className="text-sm text-gray-300">Women Artisans</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">10K+</div>
              <div className="text-sm text-gray-300">Happy Customers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">100%</div>
              <div className="text-sm text-gray-300">Authentic Products</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-sm text-gray-300">Villages Connected</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
