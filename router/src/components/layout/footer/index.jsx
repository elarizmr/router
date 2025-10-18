import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111] text-gray-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 px-6 border-b border-gray-800 pb-12">
        
        <div>
          <h2 className="text-2xl font-bold text-[#b47a38] mb-4">Outstock<span className="text-[#b47a38]">™</span></h2>
          <p className="text-gray-400 leading-relaxed mb-6">
            Outstock is a premium Templates theme with advanced admin module. It’s extremely customizable, easy to use and fully responsive and retina ready.
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-[2px] text-[#b47a38]" />
              Add: 1234 Heaven Stress, Beverly Hill, Melbourne, USA.
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-[2px] text-[#b47a38]" />
              Phone Number: (800) 123 456 789
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-[2px] text-[#b47a38]" />
              Mail: outstock@support.com
            </li>
          </ul>
        </div>

    
        <div>
          <h3 className="text-white font-semibold mb-6 text-lg">INFORMATION</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-[#b47a38] transition cursor-pointer">Careers</li>
            <li className="hover:text-[#b47a38] transition cursor-pointer">Search</li>
            <li className="hover:text-[#b47a38] transition cursor-pointer">Delivery Information</li>
            <li className="hover:text-[#b47a38] transition cursor-pointer">Privacy Policy</li>
            <li className="hover:text-[#b47a38] transition cursor-pointer">Terms & Condition</li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-white font-semibold mb-6 text-lg">OUR SERVICES</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-[#b47a38] transition cursor-pointer">Shipping Policy</li>
            <li className="hover:text-[#b47a38] transition cursor-pointer">Help & Contact Us</li>
            <li className="hover:text-[#b47a38] transition cursor-pointer">Returns & Refunds</li>
            <li className="hover:text-[#b47a38] transition cursor-pointer">Online Stores</li>
            <li className="hover:text-[#b47a38] transition cursor-pointer">Terms & Conditions</li>
          </ul>
        </div>
      </div>

      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 pt-6 text-sm text-gray-500">
        <p>
          Copyright ©{" "}
          <span className="text-[#b47a38] font-medium">Outstock</span>. All rights reserved.
        </p>

       
        <div className="flex items-center gap-5 mt-4 md:mt-0">
          <i className="ri-facebook-fill text-gray-400 hover:text-amber-400 text-lg transition"></i>
          <i className="ri-twitter-fill text-gray-400 hover:text-amber-400 text-lg transition"></i>
          <i className="ri-pinterest-fill text-gray-400 hover:text-amber-400 text-lg transition"></i>
          <i className="ri-instagram-fill text-gray-400 hover:text-amber-400 text-lg transition"></i>
          <i className="ri-tiktok-fill text-gray-400 hover:text-amber-400 text-lg transition"></i>
        </div>
      </div>
    </footer>
  );
}
