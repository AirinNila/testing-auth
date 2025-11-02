import React from "react";
// Import all necessary icons
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

// If you are using React Router, you would import Link like this:
// import { Link } from "react-router-dom";
// If not using a router, we'll use standard <a> tags.

const Footer = () => {
  // Helper for generating the current year in the copyright notice
  const currentYear = new Date().getFullYear();

  // Helper component for the navigation links
  const FooterLink = ({ href, children }) => (
    <a
      href={href}
      className="hover:text-white transition-colors duration-300 text-gray-400"
    >
      {children}
    </a>
  );
  
  // Helper component for the social media icons
  const SocialLink = ({ href, label, Icon }) => (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-white transition-colors duration-300"
    >
      <Icon className="size-5" />
    </a>
  );

  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-7xl w-full mx-auto px-4 md:px-10 py-8 md:py-16">
        <div className="flex flex-col md:flex-row md:justify-around md:space-x-8 lg:space-x-16">
          
          {/* Logo and Social Media */}
          <div className="flex flex-col items-center md:items-start mb-8 md:mb-0">
            
            {/* Logo Image */}
            <div className="relative mb-4">
              <img
                src="/images/logo.png"
                alt="Company Logo"
                width={100}
                height={100}
              />
            </div>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <SocialLink href="#" label="Twitter" Icon={FaTwitter} />
              <SocialLink href="#" label="Facebook" Icon={FaFacebook} />
              <SocialLink href="#" label="Instagram" Icon={FaInstagram} />
              <SocialLink href="#" label="LinkedIn" Icon={FaLinkedin} />
            </div>
          </div>

          {/* Location */}
          <div className="mb-8 md:mb-0">
            <h3 className="font-semibold text-white text-lg mb-2">Location:</h3>
            <address className="not-italic text-sm text-gray-400">
              10/25 (9th Commercial Floor), Eastern Plaza, <br />
              70 Bir Uttam C.R. Datta Road, <br />
              Hatirpool, Dhaka-1205
            </address>
          </div>

          {/* Contacts */}
          <div className="mb-8 md:mb-0">
            <h3 className="font-semibold text-white text-lg mb-2">Contacts:</h3>
            <ul className="text-sm text-gray-400">
              <li>Mobile: 01234-567890</li>
              <li>Whatsapp: 01234-567890</li>
              <li>Email: info@email.com</li>
            </ul>
          </div>
        </div>

        {/* Horizontal Line */}
        <hr className="my-8 border-gray-700" />

        {/* Footer Links */}
        <div className="flex flex-wrap justify-center text-sm md:text-base space-x-4 mb-4 md:mb-8">
          <FooterLink href="#">Blog</FooterLink>
          <FooterLink href="#">Support Center</FooterLink>
          <FooterLink href="#">Delivery Policy</FooterLink>
          <FooterLink href="#">Warranty</FooterLink>
          <FooterLink href="#">Privacy Policy</FooterLink>
          <FooterLink href="#">Return and Refund Policy</FooterLink>
          <FooterLink href="#">Terms and Conditions</FooterLink>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs md:text-sm text-gray-500">
          © {currentYear} website name. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;