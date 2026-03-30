"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import OverlayImage from "@/components/OverlayImage";

export default function Ecoles() {
    const ecoles = [
        { nom: "École primaire de Pontgouin", img: "/groupement_scolaire.png" },
        {nom: "Ecole Montessori Colombes et Colibri", img: "/ecole-montessori.png"},
        { nom: "École de musique", img: "/ecole_musique.png" },
    ];

    const image={
        src: '/ecoles.jpg',
        alt: 'Présentation des écoles de Pontgouin',
        title: 'Les écoles à Pontgouin'
    }
    
    return (
        <>
            <OverlayImage img={image} />
            <section className="py-16">
            <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-8">Écoles et Éducation</h2>
            <div className="grid md:grid-cols-2 gap-6">
                {ecoles.map((ecole, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl shadow overflow-hidden hover:shadow-lg transition hover:-translate-y-1"
                >
                    <Image src={ecole.img} alt={ecole.nom} width={400} height={200} className="w-full h-48 object-cover" />
                    <div className="p-4">
                    <h3 className="text-xl font-semibold">{ecole.nom}</h3>
                    </div>
                </motion.div>
                ))}
            </div>
            </div>
        </section>
        </>
    )
}