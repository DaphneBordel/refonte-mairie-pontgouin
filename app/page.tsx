"use client";
import photo from '@/app/pontgouin.png';
import Image from 'next/image';
import { motion } from "framer-motion";
import { ClipboardDocumentIcon, BuildingLibraryIcon, MapIcon, PhoneIcon } from "@heroicons/react/24/outline";


export default function Home() {

  const accessRapides = [
    { title: 'Démarches', link: '/demarches', icon: ClipboardDocumentIcon },
    { title: 'Services municipaux', link: '/services', icon: BuildingLibraryIcon },
    { title: 'Urbanisme', link: '/urbanisme', icon: MapIcon },
    { title: 'Contact', link: '/contact', icon: PhoneIcon },
  ];

  const actualitesJson = [
    {
      id: 'actu1',
      title: 'Résultats du 1er tour des élections municipales 2026',
      image: '/elections.png',
      description: 'Madame Sylvie Zwiebel a été élue maire de Pontgouin. Consultez notre article pour connaître le détail des élections',
    },
    {
      id: 'actu2',
      title: '7èmes boucles entre Beauce et Perche, le 29 mars 2026.',
      image: '/boucles.png',
      description: 'La course inter-régionale de cyclisme passera cette année à Pontgouin.',
    },
    {
      id: 'actu3',
      title: 'Chasse aux oeufs organisée par le Café culturel pour les enfants et leur famille',
      image: '/chasse_oeufs.png',
      description: 'Le dimanche 5 avril 2026 de 10h à 12h le café culturel pour les enfants et leur famille vous invitent à une grande chasse aux oeufs dans le parc de l\église de Pontgouin',
    }
  ];

  const agendaJson = [
    {
      id: 'ag1',
      title: 'Marché des Créateurs à Pontgouin',
      date: '2025-05-17',
      time: '10:00',
      location: 'La Maison Jaune, Place des Halles',
      description: 'Marché des créateurs et artisans locaux avec ateliers et animations.',
      image: '/marche_createur.png'
    },
    {
      id: 'ag2',
      title: 'Papote entre voisins',
      date: '2025-03-09',
      time: '19:00',
      location: 'La Maison Jaune, Place des Halles',
      description: 'Moment convivial animé pour les habitants du village.',
      image: '/papote.png'
    },
    {
      id: 'ag3',
      title: 'Fête Communale',
      date: '2025-07-14',
      time: '11:30',
      location: 'Place de la Mairie',
      description: 'Animations et jeux pour célébrer la Fête Nationale.',
      image: '/fete-communale.png'
    },
    {
      id: 'ag4',
      title: 'Atelier Couture & Artisanat',
      date: '2025-06-07',
      time: '14:00',
      location: 'Salle des Fêtes',
      description: 'Atelier créatif ouvert à tous, organisé par l’association locale.',
      image: '/atelier-couture.png'
    }
  ];


  return (
    <div>
      {/* HERO */}
      <section className="relative z-0 h-[500px] text-white">
        <Image alt="Image de Pontgouin" src={photo} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative max-w-6xl mx-auto px-6 h-full flex flex-col justify-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold mb-4"
          >
            Bienvenue à Pontgouin
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl mb-6"
          >
            Retrouvez toutes les informations utiles, démarches et actualités
          </motion.p>
        </div>
      </section>

      {/* ACCÈS RAPIDES */}
      <section className="py-0 bg-gray-50">
        <div className="max-w-6xl -my-14 mx-auto grid md:grid-cols-4 gap-6 h-50">
          {accessRapides.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={index}
                href={item.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                className="relative flex flex-col items-center justify-center overflow-hidden rounded-t-full shadow hover:shadow-lg transition transform hover:-translate-y-1 w-50 h-25 bg-[#D3AB5F]"
              >
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/25 transition-colors z-10">
                  <span className="text-white text-2xl opacity-0 hover:opacity-100 transition-opacity">
                    <i className="fa fa-search" aria-hidden="true"></i>
                  </span>
                </div>
                <Icon className="h-10 w-10 text-white z-20" />
                <p className="mt-2 font-medium text-white z-20">{item.title}</p>
              </motion.a>
            );
          })}
        </div>
      </section>

      {/* ACTUALITÉS */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">Actualités</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {actualitesJson.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition transform cursor-pointer"
              >
                <div className="overflow-hidden rounded-t-3xl">
                  <Image
                    alt={`Image actualités ${item.title}`}
                    src={item.image}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-xl mb-2 hover:text-blue-600 transition-colors">{item.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                  <a href="#" className="text-blue-700 font-semibold hover:underline">Lire la suite →</a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* AGENDA */}
      <section className="py-16" style={{backgroundColor: '#efd8ac'}}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8">Agenda</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {agendaJson.map((event,i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Image avec zoom au hover */}
              <div className="overflow-hidden">
                <motion.img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                <p className="text-sm text-gray-600">{event.date} – {event.time}</p>
                <p className="text-sm text-gray-600">{event.location}</p>
                <p className="mt-2 text-gray-700">{event.description}</p>
              </div>
            </motion.div>
          ))}
          </div>
        </div>
      </section>

      {/* PRÉSENTATION */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <Image alt='Image du village de Pontgouin' src="/village.png" className="rounded-2xl shadow" width={400} height={200} />
          <div>
            <h2 className="text-3xl font-bold mb-4">Votre commune</h2>
            <p className="text-gray-700 mb-4">
              Pontgouin est une commune dynamique offrant un cadre de vie agréable,
              entre patrimoine, nature et services de proximité.
            </p>
            <a href="/commune" className="text-blue-700 font-semibold">Découvrir la commune →</a>
          </div>
        </div>
      </section>

      {/* INFOS PRATIQUES */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold mb-2">Horaires</h3>
            <p className="text-sm">Lundi - Vendredi : 9h - 12h / 14h - 17h</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">Contact</h3>
            <p className="text-sm">📞 02 00 00 00 00</p>
            <p className="text-sm">✉️ mairie@pontgouin.fr</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">Adresse</h3>
            <p className="text-sm">Mairie de Pontgouin</p>
          </div>
        </div>
      </section>
    </div>
  );
}
