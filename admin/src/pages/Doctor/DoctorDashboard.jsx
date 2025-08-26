
import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from '../../context/AppContext';
import { FaCalendarAlt, FaUserMd, FaUserCheck, FaStar, FaEuroSign, FaHistory, FaComments, FaBell, FaFileInvoiceDollar, FaUserEdit, FaCog, FaTrophy, FaBookMedical, FaCertificate, FaChartLine, FaMedal, FaGraduationCap, FaEnvelopeOpenText } from 'react-icons/fa';

const DoctorDashboard = () => {
  const { dToken, dashData, getDashData, cancelAppointment, completeAppointment } = useContext(DoctorContext);
  const { slotDateFormat, currency } = useContext(AppContext);

  useEffect(() => { if (dToken) getDashData(); }, [dToken, getDashData]);

  const navigate = useNavigate();
  if (!dashData) return null;

  // Tuiles statistiques rapides
  const statsTiles = [
    { icon: <FaCalendarAlt className="text-blue-700 text-3xl" />, label: 'Consultations', value: dashData.appointments },
    { icon: <FaUserMd className="text-green-600 text-3xl" />, label: 'Patients suivis', value: dashData.patients },
    { icon: <FaStar className="text-yellow-500 text-3xl" />, label: 'Satisfaction', value: dashData.satisfaction + ' %' },
    { icon: <FaEuroSign className="text-purple-600 text-3xl" />, label: 'Revenus', value: currency + ' ' + dashData.earnings },
    { icon: <FaTrophy className="text-orange-500 text-3xl" />, label: 'Classement', value: dashData.rank },
  ];

  // Modules du dashboard
  const modules = [
    { icon: <FaChartLine className="text-blue-700 text-2xl" />, title: 'Statistiques avancées', desc: 'Consultations, classement, satisfaction, revenus.', action: () => navigate('/doctor-dashboard') },
    { icon: <FaCalendarAlt className="text-green-600 text-2xl" />, title: 'Gestion des rendez-vous', desc: 'Disponibilités, marquer terminé, demandes entrantes.', action: () => navigate('/doctor-appointments') },
    { icon: <FaHistory className="text-gray-700 text-2xl" />, title: 'Historique consultations', desc: 'Patients, dossiers, prescriptions.', action: () => navigate('/doctor-appointments') },
    { icon: <FaUserCheck className="text-blue-500 text-2xl" />, title: 'Demandes patients', desc: 'Acceptation, ordonnances, certificats.', action: () => navigate('/doctor-appointments') },
    { icon: <FaComments className="text-purple-600 text-2xl" />, title: 'Messagerie & notifications', desc: 'Messages, rappels, résultats.', action: () => navigate('/doctor-messages') },
    { icon: <FaFileInvoiceDollar className="text-yellow-600 text-2xl" />, title: 'Paiements & transactions', desc: 'Factures, reçus, stats financières.', action: () => navigate('/doctor-appointments') },
    { icon: <FaUserEdit className="text-blue-900 text-2xl" />, title: 'Profil professionnel', desc: 'Infos, diplômes, réputation.', action: () => navigate('/doctor-profile') },
    { icon: <FaGraduationCap className="text-green-700 text-2xl" />, title: 'E-learning médical', desc: 'Articles, formations, conférences.', action: () => navigate('/doctor-dashboard') },
    { icon: <FaCog className="text-gray-700 text-2xl" />, title: 'Paramètres', desc: 'Sécurité, préférences, support.', action: () => navigate('/doctor-dashboard') },
    { icon: <FaMedal className="text-orange-500 text-2xl" />, title: 'Gamification', desc: 'Points, badges, classements.', action: () => navigate('/doctor-dashboard') },
  ];

  return (
    <div className="m-5">
      <h1 className="text-2xl md:text-3xl font-extrabold text-blue-900 mb-8 text-center">Tableau de bord Docteur</h1>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 mb-10">
        {statsTiles.map((tile, idx) => (
          <div key={idx} className="bg-white/90 rounded-2xl shadow-lg p-6 flex flex-col items-center gap-2 border border-blue-100 min-h-[110px]">
            {tile.icon}
            <span className="font-bold text-blue-900 text-lg">{tile.label}</span>
            <span className="text-gray-700 text-xl font-extrabold">{tile.value}</span>
          </div>
        ))}
      </div>

      {/* Modules */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7 mb-10">
        {modules.map((mod, idx) => (
          <button
            key={idx}
            type="button"
            className="bg-white/95 rounded-2xl shadow-xl p-6 flex flex-col items-center gap-3 border border-blue-50 hover:scale-[1.03] transition min-h-[150px] focus:outline-none focus:ring-2 focus:ring-blue-300 active:scale-95 cursor-pointer"
            onClick={mod.action ? mod.action : undefined}
            tabIndex={0}
          >
            {mod.icon}
            <span className="font-bold text-blue-900 text-base text-center">{mod.title}</span>
            <span className="text-gray-600 text-sm text-center">{mod.desc}</span>
          </button>
        ))}
      </div>

      {/* Derniers rendez-vous (exemple) */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="font-semibold text-blue-800 mb-4 flex items-center gap-2"><FaCalendarAlt className="text-blue-400" /> Derniers rendez-vous</h2>
        <div className="divide-y">
          {dashData.latestAppointments.slice(0, 5).map((item, index) => (
            <div className="flex items-center py-4 gap-4" key={index}>
              <img className="rounded-full w-12 h-12 border-2 border-blue-100" src={item.userData.image} alt="" />
              <div className="flex-1 text-sm">
                <p className="text-gray-800 font-medium">{item.userData.name}</p>
                <p className="text-gray-600">Booking on {slotDateFormat(item.slotDate)}</p>
              </div>
              {item.cancelled
                ? <p className='text-red-400 text-xs font-medium'>Annulé</p>
                : item.isCompleted
                  ? <p className='text-green-500 text-xs font-medium'>Terminé</p>
                  : <div className='flex gap-2'>
                    <button onClick={() => cancelAppointment(item._id)} className='bg-red-100 text-red-600 px-3 py-1 rounded font-semibold text-xs hover:bg-red-200 transition'>Annuler</button>
                    <button onClick={() => completeAppointment(item._id)} className='bg-green-100 text-green-700 px-3 py-1 rounded font-semibold text-xs hover:bg-green-200 transition'>Terminer</button>
                  </div>
              }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;