'use client';

import { motion } from "framer-motion";
import OverlayImage from '@/components/OverlayImage';
import Image from 'next/image';

export default function Gites() {

    const image = {
        src: '/gites.png', 
        alt: 'Présentation des gites de Pontgouin',
        title: 'Gites à Pontgouin'
    }
    
    const gites = [
        {nom: 'La Barretterie (2 épis)', img: '/gite-barreterie.jpg', proprietaire:'Véronique et Michel BAZOGE', details: '', numero: '02 37 37 47 40', 
            description: <p>Pour réserver, vous pouvez contacter le site des Gîtes de France : <a className="text-blue-600 underline hover:text-blue-800"  href='https://www.gites-de-france.com/fr/centre-val-de-loire/eure-et-loir/la-barretterie-h28g007530'>La Barretterie</a> ou sur Gites de France: <a className="text-blue-600 underline hover:text-blue-800"  href="resa@gites-de-france-eure-et-loir.com">La Barretterie</a>  ou par téléphone au  02 38 43 30 90</p>},
        {nom : 'Gîte « Le domaine de Gloria » (3 épis)', img: '/gite-gloria.jpg', proprietaire: 'Marie-Christine JUMEAU', details: '5 personnes (2 chambres)', numero: '06 58 04 96 56', description: <p>Pour réserver sur Airbnb : <a className="text-blue-600 underline hover:text-blue-800"  href="https://www.airbnb.fr/rooms/15496302?adults=1&federated_search_id=fecd39ce-4c02-44f6-9228-0c4961ae2d04&source_impression_id=p3_1620812534_3d9XUmpU%2BootyvWx">Le Domaine de Gloria</a> ou sur le site de Gîtes de France : <a className="text-blue-600 underline hover:text-blue-800"  href="https://www.gites-de-france.com/fr/centre-val-de-loire/eure-et-loir/le-domaine-de-gloria-h28g019912">Le Domaine de Gloria</a></p>},
        {nom: 'Chambre d’hôte et table d’hôte', img: '/gite-3.jpg', proprietaire: 'Annelyse et Emmanuel', details:'2 personnes (1 chambre)', numero: '', description: <p>Pour réserver sur le site d’Airbnb : <a className="text-blue-600 underline hover:text-blue-800"  href="https://www.airbnb.fr/rooms/45418268?source_impression_id=p3_1664054967_CB%2FRFNAtSFKQhxKx">Chez Annelyse et Emmanuel</a></p>},
        {nom: 'La Chapelle Saint Jean (XIIIème siècle)', img: '/gite-chapelle.jpg', proprietaire: 'Iris FOSSIER', details:'3 personnes (1 chambre)', numero: '', description: <p>Pour réserver sur le site d’Airbnb : <a className="text-blue-600 underline hover:text-blue-800"  href="https://www.airbnb.fr/rooms/36017956?source_impression_id=p3_1664054512_rIzFEHyOwYUpCYZW">La Chapelle Saint-Jean</a></p>},
        {nom: 'La Petite Grange ', img: '/gite-petite-grange.jpg', proprietaire: 'Claudine GRET-LEROY', details:'12 personnes (4 chambres)', numero: '06 31 31 12 20', description: <p>Pour réserver sur le site d’Airbnb : <a className="text-blue-600 underline hover:text-blue-800"  href="https://www.airbnb.fr/rooms/26487300?source_impression_id=p3_1664056338_hf0t4ztGyCn5i8TT">La Petite Grange</a> ou sur notre site : <a className="text-blue-600 underline hover:text-blue-800"  href="https://gite-de-la-petite-grange.business.site/">Gite de Petite Grange</a></p>},
        {nom: 'Gîte La Chaumière (3 épis)', img: '/gite-chaumiere.jpg', proprietaire: 'Nathalie', details:'8 personnes (3 chambres)', numero: '06 10 16 38 72', description: <p>Réservation sur le site des Gîtes de France : <a className="text-blue-600 underline hover:text-blue-800"  href="https://www.gites-de-france.com/fr/centre-val-de-loire/eure-et-loir/la-chaumiere-h28g019672">La Chaumière</a></p>},
        {nom: 'Gîte de groupe « La Ferme de Fouville »', img: '/gite-fouville.jpg', proprietaire: 'Carole DE SOUSA et Philippe PREVOST', details:'23 personnes (5 chambres) - Salle de mariage', numero: '06 75 04 17 81', description: <p>Réservations sur le site : <a className="text-blue-600 underline hover:text-blue-800"  href="http://lafermedefouville.com/">La Ferme de Fouville</a></p>},
        {nom: 'Gîte Une Pause aux Halles (2 épis)', img: '/gite-halles.jpg', proprietaire: 'Sylvie COUTANT', details:'5 personnes (1 chambre + canapé convertible)', numero: '06 27 80 54 90', description: <p>Réservations sur le site des Gîtes de France : <a className="text-blue-600 underline hover:text-blue-800"  href="https://www.gites-de-france.com/fr/centre-val-de-loire/eure-et-loir/une-pause-aux-halles-h28g019964">Une Pause aux Halles</a> ou sur le site d’Airbnb : <a className="text-blue-600 underline hover:text-blue-800"  href="https://www.airbnb.fr/rooms/48266764?source_impression_id=p3_1664057372_%2BDYvCRIH1bqdkMi">Une Pause aux Halles</a> </p>},
        {nom: 'Le Clos Souvigny', img: '/gite-clos-sauvignon.jpg', proprietaire: 'Laura et Juline GUILLAUME', details:'', numero: '', description: <p>Plaquette de présentation : Tarif Clos Souvigny</p>}
    ];

    const container = {
    hidden: {},
    visible: {
        transition: {
        staggerChildren: 0.15
        }
    }
    };

    const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
    };

    return (
        <div>
            <OverlayImage img={image} />
            {/* CONTENU */}
            <div className="relative z-10 py-16">
                <div className="max-w-6xl mx-auto px-6">
                
                    <h2 className="text-3xl font-bold mb-8">Nos hébergements</h2>
                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 gap-6"
                        >
                        {gites.map((item, i) => (
                            <motion.div
                            key={i}
                            variants={itemAnimation}
                            className="bg-white rounded-2xl shadow overflow-hidden hover:shadow-lg transition hover:-translate-y-1"
                            >
                            <Image
                                src={item.img}
                                alt={item.nom}
                                width={400}
                                height={200}
                                className="w-full h-48 object-cover"
                            />

                            <div className="p-4">
                                {item.nom && <h3 className="text-xl font-semibold mb-2">{item.nom}</h3>}
                                {item.details && <p className="text-gray-700">{item.details}</p>}
                                {item.proprietaire && <p className="text-gray-700">{item.proprietaire}</p>}
                                {item.numero && <p className="text-gray-700">{item.numero}</p>}
                                {item.description && <div className="text-gray-700">{item.description}</div>}
                            </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </div>
    )
}