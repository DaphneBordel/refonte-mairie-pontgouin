import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#1f2937] text-gray-300 mt-24">

      {/* LOGO CENTRAL (qui déborde) */}
      <div className="absolute left-1/2 -top-20 transform -translate-x-1/2 z-10">
        <Image
          src={'/logo-detoure3.png'}
          alt="Logo mairie"
          width={330}
          height={300}
        />
      </div>

      {/* CONTENU */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10 items-start">

        {/* GAUCHE : CONTACT */}
        <div className="space-y-4">
          <h3 className="text-white font-semibold text-lg">
            Mairie de Pontgouin
          </h3>

          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2">
              <MapPin size={16} /> 1 rue de la Mairie
            </p>
            <p className="flex items-center gap-2">
              <Phone size={16} /> 02 00 00 00 00
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 mt-4 bg-[#D3AB5F] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#c49a4f] transition"
          >
            <Mail size={16} />
            Nous contacter par email
          </Link>
        </div>

        {/* CENTRE : VIDE (le logo prend la place visuellement) */}
        <div></div>

        {/* DROITE : HORAIRES */}
        <div className="space-y-4 text-sm">
          <h3 className="text-white font-semibold text-lg">
            Ouverture du secrétariat
          </h3>

          <ul className="space-y-1">
            <li>Lundi : 9h - 12h / 14h - 17h</li>
            <li>Mardi : 9h - 12h</li>
            <li>Mercredi : Fermé</li>
            <li>Jeudi : 9h - 12h / 14h - 17h</li>
            <li>Vendredi : 9h - 12h</li>
          </ul>

          <Link
            href="/mentions-legales"
            className="inline-block mt-4 text-gray-400 hover:text-white"
          >
            Mentions légales
          </Link>
        </div>
      </div>

      {/* BAS */}
      <div className="border-t border-gray-700 py-4 text-center text-sm">
        © {new Date().getFullYear()} Mairie de Pontgouin
      </div>
    </footer>
  );
}