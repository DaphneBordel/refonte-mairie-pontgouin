'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import OverlayImage from "@/components/OverlayImage";

export default function Conseil() {

  const image = {
    src: '/conseil-municipal-marianne.png',
    alt: 'Présentation du conseil municipal',
    title: "Le conseil municipal"
  }

  return (
    <>
      <OverlayImage img={image} />
      <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Image principale */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Image
            src={'/conseil-municipal.jpg'}
            alt="Conseil municipal de Pontgouin"
            width={600}
            height={400}
            className="rounded-2xl shadow-lg object-cover"
          />
        </motion.div>

        {/* Liste des élus */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold mb-4">Les représentants du conseil</h2>

          {/* Maire */}
          <div>
            <h3 className="text-lg font-semibold text-blue-700 mb-1">La Maire</h3>
            <p className="text-gray-800">Sylvie Zwiebel</p>
          </div>

          {/* Adjoints */}
          <div>
            <h3 className="text-lg font-semibold text-blue-700 mb-1">Les adjoints</h3>
            <p className="text-gray-800">Marcel Rique – Alice de Perseval</p>
          </div>

          {/* Conseillers */}
          <div>
            <h3 className="text-lg font-semibold text-blue-700 mb-2">Les conseillers</h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-gray-700">
              <p>Stéphane Chauvin</p>
              <p>Anne-Sophie Huet</p>
              <p>Samuel Cirou</p>
              <p>Fanny Labonne</p>
              <p>Luc Delemotte</p>
              <p>Natacha Poirier</p>
              <p>Stéphanie Dervillers</p>
              <p>Arnaud Potelle</p>
              <p>Marie Dubois</p>
              <p>Kevin Pourtout</p>
              <p>Mary-Carmen Gaillard</p>
              <p>Mikael Remaud</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
    </>
  );
}