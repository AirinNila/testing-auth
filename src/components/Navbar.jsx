import React, { useEffect, useState } from "react";
// --- Importing professional icons from react-icons ---
import {
  FaUser, FaBars, FaTimes, FaRegHeart, FaOpencart, FaHome, FaStore,
  FaInfoCircle, FaPhone, FaSearch, FaChevronDown, FaThLarge, FaRegUser, FaSignOutAlt
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import  supabase  from '../helper/supabaseClient';

// Component to handle navigation logic and active state coloring
const NavLinkItem = ({ to, children, className = "", isActive = false, onClick, icon: Icon, isButton = false, ...props }) => {
  // Determine color class based on active state
  const activeClass = isActive
    ? "text-blue-600 font-semibold" // Primary color: blue-600
    : "text-gray-600 hover:text-blue-600"; // Secondary color: gray-600

  // If it's a button (like the mobile menu toggle), don't wrap in Link
  if (isButton) {
    return (
      <button
        onClick={onClick}
        className={`transition-colors duration-200 ${activeClass} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`transition-colors duration-200 ${activeClass} ${className}`}
      {...props}
    >
      {Icon && <Icon className="size-5" />}
      {children}
    </Link>
  );
};

const StandardImage = ({ src, alt, className = "" }) => (
  <img src={src} alt={alt} className={className} />
);

// --- Main Component ---

export default function Navbar() {
  const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState("/");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // state declaration eita dhore nilam: const [isLoggedIn, setIsLoggedIn] = useState(false);

useEffect(() => {
  // Supabase session check: User logged in ki na dekhar jonne
  const checkSession = async () => {
    try {
      // Supabase Auth theke current session tulche
      const { data: { session } } = await supabase.auth.getSession();
      
      // Jodi session thake, setIsLoggedIn(true) set kora hobe
      setIsLoggedIn(!!session);

    } catch (error) {
      console.error("Error fetching session:", error);
      setIsLoggedIn(false); 
    }
  };

  checkSession();
  
  // Optional: Session change listener add kora
  // Live user status change handle korar jonne eita khub important.
  const { data: authListener } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      setIsLoggedIn(!!session);
    }
  );

  // Cleanup function: Component unmount hole listener remove kore debe
  return () => {
    if (authListener && typeof authListener.unsubscribe === 'function') {
        authListener.unsubscribe();
    }
  };
}, []);

  const categories = [
    "Rod", "Cement", "Tin Sheet", "Stone & Sand", "Hardware", "Grocery",
    "Cosmetics", "Mobile", "Electric", "Electronics", "Furniture",
  ];

  // Desktop Menu Links & Mobile Drawer Links
  const mainPages = [
    { name: "Home", to: "/", icon: FaHome },
    { name: "Create Store", to: "/createStore", icon: FaStore },
    { name: "About Us", to: "/aboutUs", icon: FaInfoCircle },
    { name: "Contact Us", to: "/contact", icon: FaPhone },
  ];

  // Mobile Bottom Navigation (Fixed)
  const mobileNavItems = [
    { name: "Home", to: "/", icon: FaHome },
    { name: "Category", to: "/categories", icon: FaThLarge },
    { name: "Create Store", to: "/createStore", icon: FaStore },
    { name: "Profile", to: "/login", icon: FaUser },
  ];

  const toggleCategoriesDropdown = () => {
    setIsCategoriesDropdownOpen((prev) => !prev);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleNavLinkClick = (to) => {
    // Simulating router change
    setActivePage(to);
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  const handleLogout = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      console.error("Logout error:", error.message);
      alert("There was an error logging out. Please try again.");
    } else {
      console.log("User Logged Out!");
      
      // ✅ navigate hook use kore homepage-e redirect kora holo
      navigate('/'); 
    }
    
    // Safety measure: Jodi listener kaj na kore, tokhon eita state update korbe
    setIsLoggedIn(false); 

  } catch (err) {
    console.error("An unexpected error occurred during logout:", err);
    alert("Logout failed due to a network error.");
  }
};


  // --- JSX Structure ---
  return (
    <section className="shadow sticky top-0 z-50 bg-white">
      <div className="md:px-4 px-3 max-w-7xl mx-auto">

        {/* MOBILE TOP BAR (Logo, Search, Icons - Line 1) */}
        <nav className="w-full py-2 flex items-center justify-between lg:hidden">
          {/* Left: Logo */}
          <Link to="/" onClick={() => handleNavLinkClick("/")}>
            <StandardImage
              src="/images/logo.png"
              alt="logo"
              className="w-14 h-auto"
            />
          </Link>

          {/* Center: Search (Mobile) */}


          {/* Right: Cart & Wishlist */}
          <div className="flex items-center gap-3">
            {/* Wishlist */}
            <Link className="relative primary-text hover:text-blue-600 transition-colors" to="/wishlist">
              <FaRegHeart className="size-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">0</span>
            </Link>
            {/* Cart */}
            <Link className="relative primary-text hover:text-blue-600 transition-colors" to="/cart">
              <FaOpencart className="size-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">0</span>
            </Link>
          </div>
        </nav>

        {/* MOBILE HAMBURGER LINE (Line 2 for mobile) */}
        <div className="w-full py-2 flex items-center lg:hidden">
          <button
            onClick={toggleMobileMenu}
            className="p-2 border rounded primary-text hover:text-blue-600 transition-colors duration-200 flex items-center gap-2"
          >
            <FaBars className="size-5" />

          </button>
          <div className="flex-1 mx-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-3 py-1 rounded text-gray-800 border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
              />
              <div className="absolute right-0 top-0 h-full w-10 flex items-center justify-center text-gray-400">
                <FaSearch className="text-gray-400" />
              </div>
            </div>
          </div>
        </div>


        {/* DESKTOP TOP NAVIGATION (Logo, Search, Icons - Preserved Design) */}
        <nav className="w-full py-2 hidden lg:block">
          <div className="flex items-center justify-between gap-4">
            {/* Left: Logo and Search (Wider search bar) */}
            <div className="flex items-center gap-4 flex-1">
              <Link to="/">
                <StandardImage
                  src="/images/logo.png"
                  alt="logo"
                  className="w-14 h-auto"
                />
              </Link>

              {/* Search Bar - Desktop Only (max-w-3xl for big width) */}
              <div className="flex-1 max-w-3xl relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full border border-blue-400 pl-4 pr-12 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 rounded text-gray-800"
                />
                <button className="absolute right-0 top-0 h-full px-3 bg-blue-600 rounded-r transition-colors duration-200 hover:bg-blue-700 flex items-center justify-center">
                  <FaSearch className="text-white" />
                </button>
              </div>
            </div>

            {/* Right Side Icons - Desktop */}
            <div className="flex items-center gap-4 text-gray-800">
              {/* Call Us desktop*/}
              <div className="flex items-center gap-2">
                <FaPhone className="text-blue-600 text-lg" />
                <div>
                  <p className="text-[10px] primary">Call Us</p>
                  <p className="text-sm font-semibold">01973287689</p>
                </div>
              </div>



              {/* Login Icon */}
            {/* Login / Logout Button - EKHANE CHANGE KORA HOYECHE */}
              {isLoggedIn ? (
                // LOGGED IN: SHOW LOGOUT BUTTON
                <button 
                  onClick={handleLogout}
                  className="flex btn bg-red-600 rounded-full justify-center items-center hover:border-2 hover:border-red-600 text-white hover:text-red-600 hover:bg-white transition-colors duration-200 px-4 py-2"
                >
                  <FaSignOutAlt className="mr-2 text-sm" />
                  <span className="font-medium text-sm">Log Out</span>
                </button>
              ) : (
                // NOT LOGGED IN: SHOW LOGIN LINK
                <Link to="/login" className="flex btn bg-blue-600 rounded-full justify-center items-center hover:border-2 hover:border-blue-600 text-white hover:text-blue-600 hover:bg-white transition-colors duration-200 px-4 py-2">
                  <span className="font-medium text-sm">Login</span>
                </Link>
              )}


            </div>
          </div>
        </nav>

        {/* DESKTOP SECONDARY NAVIGATION (Categories & Main Links) */}
        <div className="w-full bg-white pb-3 hidden lg:block">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8 pt-6">

              {/* All Categories - Desktop Dropdown */}
              <div className="relative">
                <button
                  onClick={toggleCategoriesDropdown}
                  className="flex items-center gap-2 font-medium text-blue-600 hover:opacity-80 transition-opacity duration-200 focus:outline-none"
                >
                  <FaThLarge className="text-xl" />
                  <span>All Categories</span>
                  <FaChevronDown className={`size-3 text-gray-600 transition-transform duration-200 ${isCategoriesDropdownOpen ? "rotate-180" : ""}`} />
                </button>
                {/* Desktop Dropdown Content */}
                {isCategoriesDropdownOpen && (
                  <div className="absolute bg-white shadow-xl rounded-md mt-3 w-64 z-50 max-h-80 overflow-y-auto border border-gray-100">
                    <ul className="flex flex-col text-sm text-gray-800">
                      {categories.map((category, index) => (
                        <li key={index} className="px-4 py-2 hover:bg-gray-50 cursor-pointer transition-colors duration-150">
                          <Link
                            to={`/categories/${category.toLowerCase().replace(/\s/g, '-')}`}
                            className="w-full block text-gray-600 hover:text-blue-600"
                          >
                            {category}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Menu Links - Desktop - Active/Secondary Color Logic Applied */}
              <div className="flex items-center primary-text gap-6">
                {mainPages.map((page) => (
                  <NavLinkItem
                    key={page.to}
                    to={page.to}
                    isActive={activePage === page.to}
                    onClick={() => handleNavLinkClick(page.to)}
                    className="font-medium text-base"
                  >
                    {page.name}
                  </NavLinkItem>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-6">
            {/* Wishlist Icon */}
            <Link className="flex items-center gap-3 primary hover:text-blue-600 relative" to="/wishlist">
                <div className="flex relative">
              <FaRegHeart className="text-2xl" />
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">0</span>
              </div>
              <span className="text-xs">Wishlist</span>
            </Link>

            {/* Cart Icon */}
            <Link className="flex items-center gap-1 primary-text hover:text-blue-600 relative" to="/cart">
            <div className="flex relative">
              <FaOpencart className="text-3xl" />
               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">0</span>
              </div>
              <span className="text-xs">Cart</span>
            </Link>
            </div>
          </div>
        </div>
      </div>

      {/* --- MOBILE FIXED BOTTOM NAV --- */}
      <nav className="fixed bottom-0 left-0 w-full lg:hidden bg-white border-t shadow-lg z-50">
        <div className="flex justify-around items-center h-14 text-xs">

          {mobileNavItems.map((item) => (
            <NavLinkItem
              key={item.to}
              to={item.to}
              isActive={activePage === item.to || (item.to === "/profile" && activePage === "/login")}
              onClick={() => handleNavLinkClick(item.to)}
              icon={item.icon}
              className="flex flex-col items-center justify-center w-full h-full text-[11px]"
            >
              <span className="font-medium">{item.name}</span>
            </NavLinkItem>
          ))}
        </div>
      </nav>

      {/* --- MOBILE HAMBURGER MENU / DRAWER --- */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 lg:hidden"
          onClick={toggleMobileMenu}
        >
          <div
            className="fixed top-0 left-0 w-3/4 h-full bg-white shadow-2xl overflow-y-auto transform transition-transform duration-300 ease-in-out p-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex justify-between items-center pb-4 mb-4 border-b">
              <Link to="/" onClick={() => handleNavLinkClick("/")}>
                <StandardImage
                  src="/images/logo.png"
                  alt="logo"
                  className="w-12 h-auto"
                />
              </Link>
              <button onClick={toggleMobileMenu} className="text-gray-600 hover:text-blue-600">
                <FaTimes className="size-6" />
              </button>
            </div>

            {/* Main Menu Links (Home, Create Store, About Us, Contact Us) */}
            <nav>
              <ul className="flex flex-col gap-4">
                {mainPages.map((page) => (
                  <li key={page.to}>
                    <NavLinkItem
                      to={page.to}
                      isActive={activePage === page.to}
                      onClick={() => handleNavLinkClick(page.to)}
                      icon={page.icon}
                      className="flex items-center gap-3 text-lg font-medium py-2"
                    >
                      {page.name}
                    </NavLinkItem>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 pt-4 border-t">
              <h4 className="font-semibold text-gray-600 mb-3">Categories</h4>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {categories.slice(0, 10).map((category, index) => (
                  <li key={`mobile-cat-link-${index}`}>
                    <Link to={`/categories/${category.toLowerCase().replace(/\s/g, '-')}`} className="text-gray-600 hover:text-blue-600 transition-colors duration-150 text-sm">
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}