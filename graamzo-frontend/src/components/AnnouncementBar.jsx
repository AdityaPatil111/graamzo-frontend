import React from 'react';
import { Megaphone, Gift, TrendingUp, Sparkles } from 'lucide-react';

const AnnouncementBar = () => {
  const announcements = [
    { icon: <Gift size={16} />, text: "🎉 New Product Launch: Organic Turmeric Powder - Get 20% OFF!" },
    { icon: <Sparkles size={16} />, text: "✨ Fresh Batch Alert: Homemade Pickles Now Available" },
    { icon: <TrendingUp size={16} />, text: "🔥 Bestseller: Traditional Papad - Buy 2 Get 1 Free" },
    { icon: <Megaphone size={16} />, text: "🌾 Supporting 500+ Rural Women Artisans - Shop for a Cause" },
    { icon: <Gift size={16} />, text: "💚 Free Shipping on Orders Above ₹499" },
  ];

  // Duplicate announcements for seamless loop
  const duplicatedAnnouncements = [...announcements, ...announcements];

  return (
    <div className="bg-primary text-white py-3 overflow-hidden">
      <div className="flex whitespace-nowrap animate-scroll">
        {duplicatedAnnouncements.map((announcement, index) => (
          <div
            key={index}
            className="inline-flex items-center space-x-2 mx-8"
          >
            <span className="flex-shrink-0">{announcement.icon}</span>
            <span className="font-medium">{announcement.text}</span>
            <span className="mx-4">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
