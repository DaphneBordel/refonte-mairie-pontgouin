"use client";

import Link from 'next/link';
import { useState, useRef } from 'react';
import {
  Home, Building2, Newspaper, Users, Map,
  Briefcase, FileText, Hammer, ChevronDown,
  Menu, X
} from 'lucide-react';
import Image from 'next/image';

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const timeoutRef = useRef(null);

  const menuItems = [
    { name: "Accueil", href: "/", icon: Home },
    {
      name: "Commune",
      icon: Building2,
      children: [
        { name: "Présentation", href: "/commune" },
        { name: "Conseil municipal", href: "/conseil" },
        { name: "Procès verbaux", href: "/pv" },
        { name: "Écoles", href: "/ecoles" },
      ],
    },
    { name: "Actualités", href: "/actualites", icon: Newspaper },
    {
      name: "Vie communale",
      icon: Users,
      children: [
        { name: "Associations", href: "/associations" },
        { name: "Le Petit Gonipontin", href: "/journal" },
      ],
    },
    {
      name: "Tourisme",
      icon: Map,
      children: [
        { name: "Patrimoine local", href: "/patrimoine" },
        { name: "Les Gîtes", href: "/gites" }
      ],
    },
    {
      name: "Services",
      icon: Briefcase,
      children: [
        { name: "Bibliothèque", href: "/bibliotheque" },
        { name: "Santé et urgences", href: "/sante" },
        { name: "Commerces", href: "/commerces" },
        { name: "Artisans", href: "/artisans" },
        { name: "Déchetteries", href: "/dechets" },
        { name: "Agence Postale", href: "/poste" },
      ],
    },
    {
      name: "Mairie virtuelle",
      icon: FileText,
      children: [
        { name: "Démarches", href: "/demarches" },
        { name: "Réservation salle", href: "/reservation" },
      ],
    },
    {
      name: "Urbanisme",
      icon: Hammer,
      children: [
        { name: "Arrêtés", href: "/arretes" },
        { name: "PLUi", href: "/plui" },
        { name: "Travaux", href: "/travaux" },
      ],
    },
  ];

  // 👉 Gestion ouverture clic
  const handleClick = (index) => {
    if (openMenu === index) {
      setOpenMenu(null);
    } else {
      setOpenMenu(index);
    }
  };

  // 👉 Gestion fermeture douce
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  return (
    <header className="bg-white shadow-md relative">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between h-[115px]">
        {/* LOGO */}
        <div className="absolute top-0 left-0 transform -translate-x-1/2 z-10 h-[600px] ml-30">
          <Link href="/">
            <Image
              src={'/logo2.png'}
              alt="Logo"
              width={400}
              height={400}
              className="h-[250px] w-auto cursor-pointer"
            />
          </Link>
        </div>

        {/* HEADER CONTAINER */}
        <div className="max-w-7xl mx-auto px-6 py-[100px] flex items-center justify-center relative">
          {/* MENU DESKTOP */}
          <nav className="hidden xl:flex items-center space-x-4 text-xs xl:text-sm font-medium text-gray-700">
            {menuItems.map((item, index) => {
              const Icon = item.icon;

              if (!item.children) {
                return (
                  <Link
                    key={index}
                    href={item.href}
                    className="flex items-center gap-1 hover:text-blue-700"
                  >
                    <Icon size={16} className="hidden xl:block" />
                    {item.name}
                  </Link>
                );
              }

              return (
                <div
                  key={index}
                  className="relative"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Bouton */}
                  <div
                    className={`flex items-center gap-1 cursor-pointer hover:text-blue-700 ${
                      openMenu === index ? "text-blue-700" : ""
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClick(index);
                    }}
                  >
                    <Icon size={16} className="hidden xl:block" />
                    {item.name}
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${
                        openMenu === index ? "rotate-180" : ""
                      }`}
                    />
                  </div>

                  {/* Dropdown */}
                  {openMenu === index && (
                    <div className="absolute top-full left-0 pt-2 z-50">
                      <div
                        className="w-56 p-2 bg-white shadow-lg rounded-xl animate-fadeIn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {item.children.map((sub, i) => (
                          <Link
                            key={i}
                            href={sub.href}
                            onClick={() => setOpenMenu(null)}
                            className="block px-3 py-2 rounded-lg hover:bg-gray-100"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
        

        {/* BURGER */}
        <div className="xl:hidden">
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MENU MOBILE */}
      {mobileOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md xl:hidden z-50 animate-slideDown">
          <div className="flex flex-col p-4 space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;

              if (!item.children) {
                return (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100"
                  >
                    <Icon size={18} /> {item.name}
                  </Link>
                );
              }

              return (
                <div key={index}>
                  <div className="flex items-center gap-2 p-2 font-semibold">
                    <Icon size={18} /> {item.name}
                  </div>

                  <div className="ml-6 space-y-1">
                    {item.children.map((sub, i) => (
                      <Link
                        key={i}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="block p-2 text-sm text-gray-600 hover:bg-gray-100 rounded"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}