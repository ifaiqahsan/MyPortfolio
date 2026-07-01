import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="py-12 bg-[#3E2723] text-center">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Social Icons Row */}
        <div className="flex justify-center gap-8 mb-8 text-[#D7CCC8]">
          <a 
            href="https://instagram.com/ifaiqahsan" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-white transition-all text-xl"
          >
            <FaInstagram />
          </a>
          <a 
            href="https://facebook.com/faiqahsan" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-xl transition-all text-xl"
          >
            <FaFacebookF />
          </a>
          <a 
            href="https://wa.me/923369998642" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-white transition-all text-xl"
          >
            <FaWhatsapp />
          </a>
        </div>

        {/* Decorative Divider */}
        <div className="h-[1px] w-16 bg-[#A1887F] mx-auto mb-8"></div>
        
        <p className="text-[#D7CCC8] text-xs uppercase tracking-widest font-medium mb-4">
          © {new Date().getFullYear()} Faiq Ahsan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}