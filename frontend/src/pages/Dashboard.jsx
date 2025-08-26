import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { FaUserMd, FaCalendarAlt, FaUserEdit, FaComments, FaHeartbeat, FaCheckCircle, FaTimesCircle, FaClock, FaStar, FaCog, FaBell, FaFileInvoiceDollar, FaFileMedical, FaRegThumbsUp, FaSearch, FaEnvelopeOpenText } from 'react-icons/fa';


const Dashboard = () => {
    const { token, backendUrl, userData } = useContext(AppContext);
    const navigate = useNavigate();
    // Recherche médecins
    const [doctors, setDoctors] = useState([]);
    const [doctorFilters, setDoctorFilters] = useState({ speciality: '', location: '', experience: '', price: '', rating: '' });
    // Favoris
    const [favorites, setFavorites] = useState([]);
    // Tendances & recommandations
    const [trends, setTrends] = useState([]);
    const [articles, setArticles] = useState([]);
    // Rendez-vous
    const [appointments, setAppointments] = useState([]);
    const [upcomingAppointments, setUpcomingAppointments] = useState([]);
    const [pastAppointments, setPastAppointments] = useState([]);
    // Paiements
    const [payments, setPayments] = useState([]);
    // Messagerie
    const [unreadMessages, setUnreadMessages] = useState(0);
    // Dossier médical
    const [medicalRecords, setMedicalRecords] = useState([]);
    // Profil
    // ...

    // Chargement initial
    useEffect(() => {
        if (token) {
            fetchDoctors();
            fetchFavorites();
            fetchTrends();
            fetchArticles();
            fetchAppointments();
            fetchPayments();
            fetchUnreadMessages();
            fetchMedicalRecords();
        }
    }, [token]);

    // Fonctions de récupération (API)
    const fetchDoctors = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/doctors', { params: doctorFilters });
            if (data.success) setDoctors(data.doctors);
        } catch {}
    };
    const fetchFavorites = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/favorites', { headers: { token } });
            if (data.success) setFavorites(data.favorites);
        } catch {}
    };
    const fetchTrends = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/trends', { headers: { token } });
            if (data.success) setTrends(data.trends);
        } catch {}
    };
    const fetchArticles = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/articles');
            if (data.success) setArticles(data.articles);
        } catch {}
    };
    const fetchAppointments = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } });
            if (data.success) {
                setAppointments(data.appointments);
                const now = new Date();
                setUpcomingAppointments(data.appointments.filter(a => new Date(`${a.slotDate.split('_').reverse().join('-')}T${a.slotTime}`) > now));
                setPastAppointments(data.appointments.filter(a => new Date(`${a.slotDate.split('_').reverse().join('-')}T${a.slotTime}`) <= now));
            }
        } catch {}
    };
    const fetchPayments = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/payments', { headers: { token } });
            if (data.success) setPayments(data.payments);
        } catch {}
    };
    const fetchUnreadMessages = async () => {
        try {
            const { data } = await axios.post(backendUrl + '/api/message/unread-count', {}, { headers: { token } });
            if (data.success) setUnreadMessages(data.count);
        } catch {}
    };
    const fetchMedicalRecords = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/medical-records', { headers: { token } });
            if (data.success) setMedicalRecords(data.records);
        } catch {}
    };

    return (
        <div className="pt-8 px-2 md:px-8 max-w-7xl mx-auto">
            {/* 1. Recherche de médecins */}
            <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FaSearch /> Médecins disponibles</h2>
                <div className="flex flex-wrap gap-2 mb-4">
                    <input className="border rounded px-2 py-1" placeholder="Spécialité" value={doctorFilters.speciality} onChange={e => setDoctorFilters(f => ({...f, speciality: e.target.value}))} />
                    <input className="border rounded px-2 py-1" placeholder="Localisation" value={doctorFilters.location} onChange={e => setDoctorFilters(f => ({...f, location: e.target.value}))} />
                    <input className="border rounded px-2 py-1" placeholder="Expérience (années)" value={doctorFilters.experience} onChange={e => setDoctorFilters(f => ({...f, experience: e.target.value}))} />
                    <input className="border rounded px-2 py-1" placeholder="Tarif max (€)" value={doctorFilters.price} onChange={e => setDoctorFilters(f => ({...f, price: e.target.value}))} />
                    <input className="border rounded px-2 py-1" placeholder="Note min." value={doctorFilters.rating} onChange={e => setDoctorFilters(f => ({...f, rating: e.target.value}))} />
                    <button className="text-xs text-gray-500 underline ml-2" onClick={() => { setDoctorFilters({ speciality: '', location: '', experience: '', price: '', rating: '' }); fetchDoctors(); }}>Réinitialiser</button>
                    <button className="text-blue-600 hover:text-blue-800 font-medium underline ml-2" onClick={fetchDoctors}>Rechercher</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {doctors.length === 0 ? <p className="text-gray-400 italic">Aucun médecin trouvé</p> : doctors.slice(0, 6).map((doc, idx) => (
                        <div key={idx} className="bg-white rounded-xl shadow p-4 flex flex-col gap-2 border-l-4 border-blue-400">
                            <div className="flex items-center gap-3">
                                <img src={doc.image} alt="" className="w-12 h-12 rounded-full border-2 border-blue-200" />
                                <div>
                                    <p className="font-semibold text-blue-900">{doc.name}</p>
                                    <p className="text-sm text-gray-500">{doc.speciality}</p>
                                    <span className="flex items-center text-yellow-500 text-xs"><FaStar className="mr-1" />{doc.rating?.toFixed(1) || 'N/A'}</span>
                                </div>
                            </div>
                            <div className="flex gap-2 text-xs">
                                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">Exp: {doc.experience} ans</span>
                                <span className="bg-green-100 text-green-700 px-2 py-1 rounded">Tarif: {doc.price}€</span>
                            </div>
                            <button className="text-blue-600 underline text-xs mt-2" onClick={() => navigate(`/appointment/${doc._id}`)}>Prendre rendez-vous</button>
                            <button className="text-yellow-500 underline text-xs" onClick={() => {/* Ajouter/Supprimer favori */}}>Ajouter aux favoris</button>
                        </div>
                    ))}
                </div>
            </section>

            {/* 2. Favoris */}
            <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FaStar /> Favoris</h2>
                {favorites.length === 0 ? <p className="text-gray-400 italic">Aucun favori</p> : (
                    <ul className="flex flex-wrap gap-4">
                        {favorites.map((fav, idx) => (
                            <li key={idx} className="bg-white rounded-xl shadow p-4 flex flex-col items-center min-w-[160px]">
                                <img src={fav.image} alt="" className="w-10 h-10 rounded-full mb-2" />
                                <span className="font-medium">{fav.name}</span>
                                <span className="text-xs text-gray-500">{fav.speciality}</span>
                                <button className="text-blue-600 underline text-xs mt-2" onClick={() => navigate(`/appointment/${fav._id}`)}>Prendre rendez-vous</button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {/* 3. Tendances & recommandations */}
            <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FaRegThumbsUp /> Tendances & recommandations</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-xl shadow p-4">
                        <h3 className="font-semibold mb-2">Médecins les plus consultés</h3>
                        {trends.length === 0 ? <p className="text-gray-400 italic">Aucune statistique</p> : (
                            <ul className="flex flex-col gap-2">
                                {trends.slice(0, 5).map((trend, idx) => (
                                    <li key={idx} className="flex items-center gap-2">
                                        <img src={trend.image} alt="" className="w-8 h-8 rounded-full" />
                                        <span className="font-medium">{trend.name}</span>
                                        <span className="text-xs text-gray-500">{trend.count} consultations</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <div className="bg-white rounded-xl shadow p-4">
                        <h3 className="font-semibold mb-2">Articles santé & prévention</h3>
                        {articles.length === 0 ? <p className="text-gray-400 italic">Aucun article</p> : (
                            <ul className="flex flex-col gap-2">
                                {articles.slice(0, 3).map((art, idx) => (
                                    <li key={idx} className="flex flex-col">
                                        <span className="font-medium text-blue-800">{art.title}</span>
                                        <span className="text-xs text-gray-500">{art.summary}</span>
                                        <a href={art.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline text-xs">Lire</a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </section>

            {/* 4. Prise de rendez-vous & téléconsultation */}
            <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FaCalendarAlt /> Mes rendez-vous</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-xl shadow p-4">
                        <h3 className="font-semibold mb-2">À venir</h3>
                        {upcomingAppointments.length === 0 ? <p className="text-gray-400 italic">Aucun rendez-vous à venir</p> : (
                            <ul className="flex flex-col gap-2">
                                {upcomingAppointments.slice(0, 5).map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-2">
                                        <img src={item.docData.image} alt="" className="w-8 h-8 rounded-full" />
                                        <span className="font-medium">{item.docData.name}</span>
                                        <span className="text-xs text-gray-500">{item.slotDate} {item.slotTime}</span>
                                        <button className="text-blue-600 underline text-xs ml-2" onClick={() => navigate(`/appointment/${item.docId}`)}>Gérer</button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <div className="bg-white rounded-xl shadow p-4">
                        <h3 className="font-semibold mb-2">Historique</h3>
                        {pastAppointments.length === 0 ? <p className="text-gray-400 italic">Aucun historique</p> : (
                            <ul className="flex flex-col gap-2">
                                {pastAppointments.slice(0, 5).map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-2">
                                        <img src={item.docData.image} alt="" className="w-8 h-8 rounded-full" />
                                        <span className="font-medium">{item.docData.name}</span>
                                        <span className="text-xs text-gray-500">{item.slotDate} {item.slotTime}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </section>

            {/* 5. Paiements & factures */}
            <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FaFileInvoiceDollar /> Paiements & factures</h2>
                {payments.length === 0 ? <p className="text-gray-400 italic">Aucun paiement</p> : (
                    <ul className="flex flex-col gap-2">
                        {payments.slice(0, 5).map((pay, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                                <span className="font-medium">{pay.amount}€</span>
                                <span className="text-xs text-gray-500">{pay.date}</span>
                                <a href={pay.invoiceUrl} className="text-blue-600 underline text-xs" target="_blank" rel="noopener noreferrer">Télécharger la facture</a>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {/* 6. Messagerie interne */}
            <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FaComments /> Messagerie</h2>
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-gray-500">{unreadMessages} message(s) non lu(s)</span>
                    <button className="text-blue-600 underline text-xs" onClick={() => navigate('/messages')}>Accéder à la messagerie</button>
                </div>
            </section>

            {/* 7. Dossier médical & prescriptions */}
            <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FaFileMedical /> Dossier médical</h2>
                {medicalRecords.length === 0 ? <p className="text-gray-400 italic">Aucun document</p> : (
                    <ul className="flex flex-col gap-2">
                        {medicalRecords.slice(0, 5).map((rec, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                                <span className="font-medium">{rec.title}</span>
                                <a href={rec.url} className="text-blue-600 underline text-xs" target="_blank" rel="noopener noreferrer">Voir</a>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {/* 8. Profil & réputation */}
            <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FaUserEdit /> Profil & réputation</h2>
                <div className="bg-white rounded-xl shadow p-4 flex flex-col gap-2">
                    <span className="font-medium">{userData?.name}</span>
                    <span className="text-xs text-gray-500">{userData?.email}</span>
                    <button className="text-blue-600 underline text-xs mt-2" onClick={() => navigate('/my-profile')}>Gérer mon profil</button>
                    <button className="text-yellow-500 underline text-xs" onClick={() => {/* Noter un médecin */}}>Noter un médecin</button>
                </div>
            </section>

            {/* 9. Paramètres & support */}
            <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FaCog /> Paramètres & support</h2>
                <div className="bg-white rounded-xl shadow p-4 flex flex-col gap-2">
                    <button className="text-blue-600 underline text-xs" onClick={() => navigate('/settings')}>Préférences & sécurité</button>
                    <button className="text-blue-600 underline text-xs" onClick={() => navigate('/support')}>Assistance</button>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;