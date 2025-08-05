import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-orange-400">Leftova</h3>
            <p className="text-slate-300 leading-relaxed">
              Transform your leftover ingredients into delicious dinners. 
              No more food waste, no more dinner stress.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Company</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-300 hover:text-orange-400 transition-colors duration-200">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-orange-400 transition-colors duration-200">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-orange-400 transition-colors duration-200">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-orange-400 transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-300 hover:text-orange-400 transition-colors duration-200">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-orange-400 transition-colors duration-200">
                  Feature Requests
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-orange-400 transition-colors duration-200">
                  Bug Reports
                </a>
              </li>
              <li>
                <a href="mailto:hello@leftova.app" className="text-slate-300 hover:text-orange-400 transition-colors duration-200 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  hello@leftova.app
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Connect</h4>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-orange-400 transition-colors duration-200 group"
              >
                <Facebook className="w-5 h-5 text-slate-300 group-hover:text-white" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-orange-400 transition-colors duration-200 group"
              >
                <Twitter className="w-5 h-5 text-slate-300 group-hover:text-white" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-orange-400 transition-colors duration-200 group"
              >
                <Instagram className="w-5 h-5 text-slate-300 group-hover:text-white" />
              </a>
            </div>
            <p className="text-sm text-slate-400">
              Follow us for cooking tips and app updates!
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © {currentYear} Leftova. All rights reserved.
          </p>
          <p className="text-slate-400 text-sm">
            Made with ❤️ for home cooks everywhere
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;