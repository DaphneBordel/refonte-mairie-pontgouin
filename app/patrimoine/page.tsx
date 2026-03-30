"use client";

import OverlayImage from "@/components/OverlayImage";
import { motion } from "framer-motion";
import Image from 'next/image';

export default function Tourisme() {

    const patrimoine = [
        { nom: "Eglise Saint-Lubin", img: "/eglise-saint-lubin.png", description: "La construction de l’église remonte au XIIIe et XIVe siècles.\nAu XVIe siècle, l’église jusque là réservée à l’évêque est agrandie. Un bas-côté à 4 travées est ajouté pour accueillir les paroissiens. Au XIXe siècle, la porte de la nef qui communiquait avec la maison des évêques est murée." },
        { nom: "Le Château de la Rivière", img: "/chateau_riviere.png", description: "C’est le premier chancelier d’Aligre qui a commencé les travaux du château au début du XVIIe siècle et c’est son fils qui les a menés à terme. Il est un exemple bien conservé du style Louis XIII.\nLe pigeonnier du XVIIIe siècle est dans un bel état de conservation.\nIl comporte 940 boulins, correspondant aux 940 arpents de terres que possédait la famille d’Aligre au moment de sa construction. Le château est resté dans la famille d’Aligre jusqu’en 1926." },
        { nom: "Ecluses de Boizard", img: "/ecluses-boizard.JPG", description: "Classées Monument Historique, les écluses construites par Vauban étaient destinées au canal qui, partant de Pontgouin, devait conduire les eaux de l’Eure à Versailles situé à 80 kilomètres. \n Les travaux commencent début mai 1685, 1800 hommes procèdent alors à du terrassement. \n En 1687, le royaume rentre en guerre et le chantier est arrêté. À la fin du conflit, les travaux ne reprendront pas et le canal restera inachevé."},
        { nom: "Château des Vaux", img:"/chateau-vaux.png", description: "Au XVIIe siècle, le château des Vaux avait des proportions beaucoup plus modestes qu’aujourd’hui. Peu avant la Révolution, il fut acheté par un certain Desvaux dans le but d’en faire une ferme. En 1804, Étienne Jean François d’Aligre, en fit l’acquisition et c’est son petit-fils Etienne Marie Charles de Pomereu qui en entreprit l’agrandissement à partir de 1847.\nLe château des Vaux devint alors le rendez-vous de grandes chasses à courre dans la région très giboyeuse du Perche.\nEn 1946, l’œuvre des Orphelins Apprentis d’Auteuil installa une centaine d’orphelins. Aujourd’hui, le Château des Vaux est un établissement scolaire et de formation pour jeunes en difficultés."},
        { nom: "Ferme du Plessis", img:'/ferme_plessis.jpg', description: "Appartenant au circuit des fermes fortifiées, la Ferme du Plessis est citée dès 1219. Il s’agissait autrefois d’une place forte avec douves et pont-levis. La Ferme du Plessis s’est ensuite développée au XVe et XVIe siècle, avec la construction du corps de logis, appelé « Donjon carré Henri IV ». Cet ensemble architectural comprend un colombier monumental construit au XIXe siècle sur les bases du donjon du château fort.\nEn ancien français « Plaisseis » signifie parc ou forêt entouré de haies.\nIl existait autour des bâtiments des fossés qu’on franchissait par deux ponts-levis, aujourd’hui disparus."},
    ];

    const image = {
        src: '/patrimoine.jpg',
        alt: 'Présentation du patrimoine local',
        title: 'Le patrimoine local de Pontgouin'
    }

    return (
        <>
            <OverlayImage img={image} />
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-3xl font-bold mb-8">Les lieux à découvrir</h2>
                <div className="grid md:grid-cols-2 gap-6">
                    {patrimoine.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.2 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl shadow overflow-hidden hover:shadow-lg transition hover:-translate-y-1"
                    >
                        <Image src={item.img} alt={item.nom} width={400} height={200} className="w-full h-48 object-cover" />
                        <div className="p-4">
                        <h3 className="text-xl font-semibold mb-2">{item.nom}</h3>
                        <p className="text-gray-700">{item.description}</p>
                        </div>
                    </motion.div>
                    ))}
                </div>
                </div>
            </section>
        </>
    )
}