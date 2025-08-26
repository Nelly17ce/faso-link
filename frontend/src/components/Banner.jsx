import React, { useEffect, useState, useContext } from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { FaUserMd, FaCalendarAlt, FaStar, FaSearch, FaRegThumbsUp, FaFileInvoiceDollar, FaComments, FaFileMedical, FaUserEdit, FaCog, FaHeart, FaHistory, FaEnvelopeOpenText } from 'react-icons/fa';


const Banner = () => {
    const navigate = useNavigate();
    // Tuile = { icon, title, desc, action }
    const tiles = [
        {
            icon: <FaSearch className="text-blue-700 text-3xl" />, title: 'Médecins disponibles',
            desc: 'Recherche avancée par spécialité, localisation, expérience, tarifs, avis.',
            action: () => navigate('/doctors')
        },
        {
            icon: <FaHeart className="text-pink-500 text-3xl" />, title: 'Favoris',
            desc: 'Retrouvez et suivez vos médecins favoris.',
            action: () => navigate('/favorites')
        },
        {
            icon: <FaRegThumbsUp className="text-purple-600 text-3xl" />, title: 'Tendances & recommandations',
            desc: 'Top médecins, articles santé, check-ups recommandés.',
            action: () => navigate('/dashboard#tendances')
        },
        {
            icon: <FaCalendarAlt className="text-green-600 text-3xl" />, title: 'Rendez-vous & téléconsultation',
            desc: 'Consultez le calendrier, réservez ou accédez à l’historique.',
            action: () => navigate('/my-appointments')
        },
        {
            icon: <FaFileInvoiceDollar className="text-yellow-600 text-3xl" />, title: 'Paiements & factures',
            desc: 'Suivi des paiements, téléchargement des factures.',
            action: () => navigate('/dashboard#paiements')
        },
        {
            icon: <FaComments className="text-blue-500 text-3xl" />, title: 'Messagerie interne',
            desc: 'Échangez avec vos soignants, notifications et rappels.',
            action: () => navigate('/messages')
        },
        {
            icon: <FaFileMedical className="text-red-500 text-3xl" />, title: 'Dossier médical',
            desc: 'Accès sécurisé à vos ordonnances et analyses.',
            action: () => navigate('/dashboard#dossier')
        },
        {
            icon: <FaUserEdit className="text-blue-900 text-3xl" />, title: 'Profil & réputation',
            desc: 'Gérez vos infos, notez vos médecins.',
            action: () => navigate('/my-profile')
        },
        {
            icon: <FaCog className="text-gray-700 text-3xl" />, title: 'Paramètres',
            desc: 'Langue, sécurité, préférences, support.',
            action: () => navigate('/settings')
        },
    ];

    return (
        <section
            className="relative rounded-3xl px-2 sm:px-8 md:px-12 lg:px-20 my-10 md:mx-12 overflow-hidden shadow-2xl min-h-[340px] bg-gradient-to-br from-blue-900/90 via-blue-700/80 to-blue-400/70"
            style={{backgroundImage: `url('${assets.B}')`, backgroundSize: 'cover', backgroundPosition: 'center'}}
        >
            {/* Glass overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-700/50 to-blue-400/30 backdrop-blur-[4px] z-0" />
            <div className="relative z-10 py-10">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-10 tracking-tight text-center bg-gradient-to-r from-blue-300 via-blue-100 to-blue-400 bg-clip-text text-transparent drop-shadow-xl">
                    Tableau de bord patient
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {tiles.map((tile, idx) => (
                        <div
                            key={idx}
                            className="group bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-7 flex flex-col items-center gap-4 border border-blue-100 min-h-[190px] cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:border-blue-400 relative overflow-hidden"
                            onClick={tile.action}
                        >
                            <span className="absolute top-4 right-4 opacity-10 text-6xl pointer-events-none select-none group-hover:opacity-20 transition-all">{tile.icon}</span>
                            <span className="z-10 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 shadow group-hover:from-blue-200 group-hover:to-blue-400 mb-2 border-2 border-white">
                                {tile.icon}
                            </span>
                            <span className="font-bold text-blue-900 text-lg text-center z-10 group-hover:text-blue-700 transition-all">{tile.title}</span>
                            <span className="text-gray-600 text-sm text-center z-10 group-hover:text-blue-900 transition-all">{tile.desc}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Banner