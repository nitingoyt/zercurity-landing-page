"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

type NavLink = {
  href: string;
  label: string;
};

type AuthLink = {
  label: string;
  onClick?: () => void; 
};

interface NavbarProps {
  logo?: string; 
  navLinks: NavLink[];
  authLinks: AuthLink[];
}

const HeaderBlog: React.FC<NavbarProps> = ({ logo, navLinks, authLinks }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="headerblog  bg-gradient-to-b from-[#000F6A] to-[#01136E]  p-4 ">
      <div className="header__container container">
        {/* Logo */}
        <div className="header__logo">
          {logo ? (
            <Image
              width={30}
              height={30}
              src={logo}
              alt="Logo"
              className="header__logo-img"
            />
          ) : (
            <p className="header__logo-text">Zercurity</p>
          )}
        </div>

        {/* Nav Links (desktop) */}
        <nav className="header__nav">
          <ul className="header__menu">
            {navLinks.map((item, idx) => (
              <li key={idx} className="header__menu-list">
                <Link
                  href={item.href}
                  className={`header__menu-link ${
                    pathname === item.href ? "active" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Auth Buttons */}
        <div className="header__auth">
          {authLinks.map((btn, idx) => (
            <button
              key={idx}
              className="header__auth--btn"
              onClick={btn.onClick}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Burger Icon */}
        <button
          className="header__burger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={28} color="white" />
        </button>
      </div>

      {/* Mobile Overlay */}
      <div className={`header__overlay ${menuOpen ? "active" : ""}`}>
        <button
          className="header__close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <X size={32} color="white" />
        </button>

        <ul className="header__menu">
          {navLinks.map((item, idx) => (
            <li key={idx} className="header__menu-list">
              <Link
                href={item.href}
                className={`header__menu-link ${
                  pathname === item.href ? "active" : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="header__auth">
          {authLinks.map((btn, idx) => (
            <button
              key={idx}
              className="header__auth--btn"
              onClick={btn.onClick}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default HeaderBlog;
