'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import PresentationCommune from "./presentation";
import Link from "next/link";

export default function Commune() {

  return (
    <div className="space-y-20">

      {/* Slider images */}
      <PresentationCommune />
      <section className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">

          {/* Texte */}
          <div>
            <h2 className="text-3xl font-bold mb-4">Situation géographique</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Située en région Centre-Val de Loire, dans le département d’Eure-et-Loir,
              la commune de Pontgouin bénéficie d’un cadre naturel privilégié entre Beauce et Perche.
            </p>
            <p className="text-gray-600 leading-relaxed">
              À proximité de Chartres, elle s’inscrit dans un territoire rural dynamique,
              au cœur d’un environnement préservé traversé notamment par la rivière de l’Eure.
            </p>
          </div>

          {/* Google Map */}
          <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps?q=Pontgouin&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              className="border-0"
            ></iframe>
          </div>

        </div>
      </section>
      
      <section className="py-10">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Présentation de la commune</h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            Pontgouin est une commune rurale de caractère, comptant environ 1 100 habitants,
            offrant un cadre de vie paisible et authentique.
          </p>

          <p className="text-gray-600 leading-relaxed mb-4">
            S’étendant sur plus de 25 km², la commune séduit par la richesse de ses paysages,
            entre vallées, forêts et cours d’eau, caractéristiques du territoire du Perche.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Membre de la communauté de communes Entre Beauce et Perche,
            Pontgouin s’inscrit dans une dynamique locale alliant qualité de vie,
            proximité des services et développement territorial.
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div className="h-[400px] w-[500px] bg-gray-200 rounded-2xl overflow-hidden">
            <Image src={"/aqueduc.png"} alt="Image des vestiges de l\'aqueduc de Vauban" width={600} height={400}/>
          </div>

          {/* Texte */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Histoire et patrimoine</h2>

            <p className="text-gray-600 leading-relaxed mb-4">
              Le nom de Pontgouin trouve son origine dans un ancien pont franchissant l’Eure,
              témoin d’un passé médiéval riche et structurant pour le territoire.
            </p>

            <p className="text-gray-600 leading-relaxed mb-4">
              La commune a notamment été un lieu de résidence des évêques de Chartres,
              marquant durablement son histoire et son patrimoine.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Aujourd’hui encore, plusieurs sites remarquables témoignent de ce passé :
              église Saint-Lubin, châteaux, et vestiges de l’aqueduc de Vauban,
              illustrant l’importance historique du territoire.
            </p>
            <div className="py-10 flex justify-center">
            <Link
              href="/patrimoine"
              className="inline-flex items-center gap-2 mt-4 bg-[#D3AB5F] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#c49a4f] transition"
            >
              En savoir plus sur son patrimoine
            </Link>
          </div>
          </div>

        </div>
      </section>

      <section className="py-10 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold mb-6">Un cadre de vie privilégié</h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            Pontgouin offre un équilibre idéal entre nature et proximité urbaine.
            Sa situation à proximité de Chartres permet d’accéder facilement
            aux services tout en profitant du calme de la campagne.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Traversée par l’Eure et entourée de zones naturelles protégées,
            la commune constitue un environnement propice aux activités de plein air,
            à la détente et à la qualité de vie.
          </p>

        </div>
      </section>
    </div>
  );
}

