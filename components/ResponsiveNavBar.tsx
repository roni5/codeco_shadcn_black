// components/ResponsiveNavBar.tsx
import React, { useState } from 'react';
import MobileMenu from './MobileMenu'; // Import the mobile menu component

// Define the structure for a navigation link
interface NavLink {
  href: string;
  label: string;
}

// Define the props for the NavBar component
interface ResponsiveNavBarProps {
  links: NavLink[];
  logoSrc: string;
  getStartedHref: string;
}

const defaultLinks: NavLink[] = [
  { href: '/', label: 'Product' },
  { href: '/', label: 'Solutions' },
  { href: '/', label: 'Resources' },
  { href: '/', label: 'Company' },
];

const ResponsiveNavBar: React.FC<ResponsiveNavBarProps> = ({
  links = defaultLinks,
  logoSrc,
  getStartedHref,
}) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const toggleMobileNav = () => setMobileNavOpen(!mobileNavOpen);

  return (
    <>
      <nav className="flex justify-between items-center py-8">
        {/* Logo for Mobile/Tablet */}
        <a href="/" className="lg:hidden">
          <img src={logoSrc} alt="Logo" className="h-8" />
        </a>

        {/* Mobile Menu Button (Hamburger) */}
        <div className="lg:hidden ml-auto">
          <button
            type="button"
            onClick={toggleMobileNav}
            className="block hover:text-white text-neutral-300 focus:outline-none transition-colors duration-200"
            aria-label="Toggle mobile menu"
          >
            <svg
              className="h-6 w-6"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Mobile menu</title>
              <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
            </svg>
          </button>
        </div>

        {/* Desktop Menu Links */}
        <ul className="hidden lg:flex mr-auto items-center w-auto space-x-8">
          {links.map((link) => (
            <li key={link.label}>
              <a
                className="text-sm hover:text-white font-medium text-neutral-300 transition-colors duration-200"
                href={link.href}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop 'Get Started' Button */}
        <a
          className="hidden lg:block lg:ml-auto px-4 py-2 text-sm font-semibold text-neutral-950 bg-white hover:bg-neutral-100 rounded-full transition-all duration-200 hover:shadow-lg"
          href={getStartedHref}
        >
          Get Started
        </a>
      </nav>

      {/* Mobile Menu Component */}
      <MobileMenu
        isOpen={mobileNavOpen}
        onClose={toggleMobileNav}
        links={links}
        logoSrc={logoSrc}
        getStartedHref={getStartedHref}
      />
    </>
  );
};

export default ResponsiveNavBar;