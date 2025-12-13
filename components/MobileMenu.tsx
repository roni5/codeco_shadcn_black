// components/MobileMenu.tsx
import React from 'react';

// Define the structure for a navigation link
interface NavLink {
  href: string;
  label: string;
}

// Define the props for the MobileMenu component
interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLink[];
  logoSrc: string;
  getStartedHref: string;
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  links,
  logoSrc,
  getStartedHref,
}) => {
  return (
    <div
      className={`${
        isOpen ? 'block' : 'hidden'
      } fixed top-0 left-0 bottom-0 w-5/6 max-w-sm z-50`}
    >
      {/* Background Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-linear-to-br from-neutral-950 via-neutral-900 to-neutral-950 opacity-75 blur-3xl"
        // Note: The blur-3xl on this overlay might be causing issues on some browsers,
        // you might consider removing it if the performance/rendering is strange.
      />

      {/* Mobile Nav Content */}
      <nav className="relative flex flex-col py-6 px-6 w-full h-full bg-neutral-900 border-r border-neutral-800 overflow-y-auto">
        <div className="flex items-center mb-12">
          <a href="/" className="mr-auto">
            <img src={logoSrc} alt="Logo" className="h-8" />
          </a>
          <button type="button" onClick={onClose} aria-label="Close mobile menu">
            <svg
              className="h-6 w-6 cursor-pointer hover:text-white text-neutral-400 transition-colors duration-200"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Links */}
        <div>
          <ul>
            {links.map((link) => (
              <li className="mb-1" key={`mobile-${link.label}`}>
                <a
                  className="block p-4 text-sm font-semibold hover:bg-neutral-800 hover:text-white rounded-lg text-neutral-300 transition-all duration-200"
                  href={link.href}
                  onClick={onClose} // Optional: Close the menu when a link is clicked
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile 'Get Started' Button and Footer */}
        <div className="mt-auto">
          <div className="pt-6">
            <a
              className="block px-6 py-3 text-sm text-center font-semibold text-neutral-950 bg-white hover:bg-neutral-100 rounded-lg transition-all duration-200"
              href={getStartedHref}
              onClick={onClose}
            >
              Get Started
            </a>
          </div>
          <p className="mt-6 mb-4 text-sm text-center text-neutral-500">
            <span>© 2025 All rights reserved.</span>
          </p>
        </div>
      </nav>
    </div>
  );
};

export default MobileMenu;