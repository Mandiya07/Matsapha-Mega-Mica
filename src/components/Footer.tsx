import React from "react";
import { MapPin, Phone, Clock, Mail, ShieldAlert, Award, FileText } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800" id="main-footer">
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* About Matsapha Mega Mica */}
        <div className="flex flex-col gap-3" id="footer-about">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded bg-[#F7941D] text-white flex items-center justify-center font-bold font-mono text-base">M</span>
            <h3 className="text-white text-md font-bold tracking-tight">
              Matsapha <span className="text-[#F7941D]">Mega Mica</span>
            </h3>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed mt-2">
            Eswatini's premium hardware, building aggregate, paint mixing, and DIY home improvement destination. Serving homeowners and professional contractors across Matsapha and nation-wide.
          </p>
          <div className="flex items-center gap-2.5 mt-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">Brands represented:</span>
            <span className="text-white bg-gray-800 text-[9px] px-1.5 py-0.5 rounded font-mono font-bold">BOSCH</span>
            <span className="text-white bg-gray-800 text-[9px] px-1.5 py-0.5 rounded font-mono font-bold">PLASCON</span>
            <span className="text-white bg-gray-800 text-[9px] px-1.5 py-0.5 rounded font-mono font-bold">JOJO</span>
          </div>
        </div>

        {/* Store Location Detail */}
        <div className="flex flex-col gap-3" id="footer-location">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider text-[#F7941D]">Physical Location</h4>
          <div className="flex items-start gap-2.5 text-xs text-gray-400">
            <MapPin className="w-4 h-4 text-[#F7941D] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-gray-200">Shop B1, Matsapha Lifestyle Centre</p>
              <p>Plot 186, Corner Ludvonga Lomawa Street</p>
              <p>Matsapha, Kingdom of Eswatini</p>
              <p className="text-[11px] text-gray-500 mt-1">Nearby Landmarks: Next to Mahhala Retail Junction</p>
            </div>
          </div>
        </div>

        {/* Business and Holiday hours */}
        <div className="flex flex-col gap-3" id="footer-hours">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider text-[#F7941D]">Trading Times</h4>
          <div className="flex items-start gap-2.5 text-xs text-gray-400">
            <Clock className="w-4 h-4 text-[#F7941D] shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1 text-[11.5px]">
              <div className="flex justify-between gap-6">
                <span>Monday - Friday</span>
                <span className="font-semibold text-gray-200 font-mono">08:00 - 17:00</span>
              </div>
              <div className="flex justify-between gap-6">
                <span>Saturdays</span>
                <span className="font-semibold text-gray-200 font-mono">08:00 - 17:00</span>
              </div>
              <div className="flex justify-between gap-6">
                <span>Sundays & Holidays</span>
                <span className="font-semibold text-[#4CAF50] font-mono">09:00 - 13:00</span>
              </div>
              <p className="text-[10px] text-gray-500 mt-1">Accessible Parking & Concrete Loading bays available.</p>
            </div>
          </div>
        </div>

        {/* Rapid Reach Form or Link */}
        <div className="flex flex-col gap-3" id="footer-emergency">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider text-[#F7941D]">Emergency Coordinates</h4>
          <div className="flex flex-col gap-2 text-xs text-gray-400">
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#F7941D]" />
              Store Line: <strong className="text-gray-200 font-mono">+268 2518 7851</strong>
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#4CAF50]" />
              Trade Sourcing: <strong className="text-gray-200 font-mono">+268 7604 1224</strong>
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-gray-400" />
              Sourcing desk: <strong className="text-gray-200 hover:underline">quotes@matsaphamica.sz</strong>
            </span>
            {/* Live WhatsApp Button */}
            <a 
              href="https://wa.me/26876041224?text=Hello%20Matsapha%20Mega%20Mica%20team,%20I%20would%20like%20to%20inquire%20about%20building%20supplies%20quotation."
              target="_blank" 
              rel="noreferrer"
              className="mt-2 bg-[#4CAF50] hover:bg-[#43a047] text-white py-1.5 px-3 rounded text-[11px] font-semibold text-center uppercase tracking-wide inline-block"
              id="whatsapp-chat-link"
            >
              💬 WhatsApp Contractor Line
            </a>
          </div>
        </div>
      </div>

      {/* Trust credentials branding */}
      <div className="bg-gray-950/80 border-t border-gray-800 text-[10.5px] py-4 text-center px-4" id="footer-copyright">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-gray-500">
          <p>© {currentYear} Matsapha Mega Mica. All rights reserved. Plot 186 Corner Ludvonga Lomawa Street, Matsapha.</p>
          <p className="flex items-center gap-1.5 mt-1 sm:mt-0">
            <Award className="w-3 h-3 text-[#F7941D]" />
            Eswatini's Authorized Home Improvement Centre • WCAG 2.2 Compliant
          </p>
        </div>
      </div>
    </footer>
  );
}
