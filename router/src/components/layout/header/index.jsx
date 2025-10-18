import { Menu, Search, ShoppingBag, ChevronDown, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-md border-b border-gray-200"
          : "bg-background border-b border-border"
      }`}
    >
      <div className="flex justify-between items-center py-4 px-10 text-foreground max-w-7xl mx-auto">
        
        <div className="flex items-center space-x-1">
          <h1 className="text-2xl font-extrabold tracking-tight">
            Out<span className="font-semibold">stock</span>
            <sup className="text-xs font-medium ml-1">™</sup>
          </h1>
        </div>

        
        <nav className="hidden lg:flex items-center space-x-8 text-muted-foreground text-[15px] relative">
          <Link to="/" className="flex items-center hover:text-foreground transition">
            Home <ChevronDown size={16} strokeWidth={1.5} className="ml-1" />
          </Link>
          <Link to="/shop" className="flex items-center hover:text-foreground transition">
            Shop <ChevronDown size={16} strokeWidth={1.5} className="ml-1" />
          </Link>
          <Link to="/product" className="flex items-center hover:text-foreground transition">
            Product <ChevronDown size={16} strokeWidth={1.5} className="ml-1" />
          </Link>
          <Link to="/collections" className="flex items-center hover:text-foreground transition">
            Collections <ChevronDown size={16} strokeWidth={1.5} className="ml-1" />
          </Link>
          <Link to="/blog" className="flex items-center hover:text-foreground transition">
            Blog <ChevronDown size={16} strokeWidth={1.5} className="ml-1" />
          </Link>

          
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("pages")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button className="flex items-center hover:text-foreground transition">
              Pages <ChevronDown size={16} strokeWidth={1.5} className="ml-1" />
            </button>

            {openDropdown === "pages" && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-white shadow-lg border border-gray-100 rounded-sm">
                {[
                  { name: "Contact Us", link: "/contact" },
                  { name: "About Us", link: "/about" },
                  { name: "FAQs Page", link: "/faq" },
                  { name: "Pricing", link: "/pricing" },
                  { name: "Our Team", link: "/team" },
                  { name: "Search Page", link: "/search" },
                  { name: "404 Page", link: "/404" },
                  { name: "Coming Soon", link: "/coming-soon" },
                ].map((page, i) => (
                  <Link
                    key={i}
                    to={page.link}
                    className="flex items-center justify-between px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition"
                  >
                    {page.name}
                    <ChevronRight size={14} className="text-gray-400" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        
        <div className="flex items-center space-x-6 text-foreground">
          <button className="flex items-center gap-1 hover:text-muted-foreground transition-colors">
            <Search size={18} strokeWidth={1.8} />
            <span className="hidden sm:inline text-[15px]">Search</span>
          </button>
          <button className="flex items-center gap-1 hover:text-muted-foreground transition-colors">
            <ShoppingBag size={18} strokeWidth={1.8} />
            <span className="hidden sm:inline text-[15px]">Cart(0)</span>
          </button>
          <button className="hover:text-muted-foreground transition-colors">
            <Menu size={22} strokeWidth={2} />
          </button>
        </div>
      </div>
    </header>
  );
}
