import { createContext, useState } from "react";
import axios from 'axios';
import { toast } from 'react-toastify';

export const DoctorContext = createContext();

const DoctorContextProvider = (props) => {
    const [dToken, setDToken] = useState(localStorage.getItem('dToken') || '');
    const [appointments, setAppointments] = useState([]);
    const [dashData, setDashData] = useState(null);
    const [profileData, setProfileData] = useState(null);
    const [doctorSlots, setDoctorSlots] = useState([]);

    // Fonction pour récupérer les créneaux du médecin
    const getDoctorSlots = async () => {
        try {
            const response = await axios.get("http://localhost:4000/api/doctor/my-slots", {
                headers: { dToken }
            });
            
            if (response.data?.success) {
                setDoctorSlots(response.data.slots);
            } else {
                toast.error(response.data?.message || "Erreur lors de la récupération des créneaux");
            }
        } catch (error) {
            console.error("Error fetching slots:", error);
            toast.error(error.response?.data?.message || "Erreur serveur");
        }
    };

    // Fonction pour ajouter un créneau
    

    // Fonction pour mettre à jour un créneau
    const handleUpdateSlot = async (slotId, updatedData) => {
        try {
            const response = await axios.put(
                "http://localhost:4000/api/doctor/update-slot",
                { 
                    slotId,
                    ...updatedData 
                },
                { headers: { dToken } }
            );

            if (response.data?.success) {
                toast.success("Créneau mis à jour avec succès");
                await getDoctorSlots();
                return true;
            } else {
                toast.error(response.data?.message || "Erreur lors de la mise à jour");
                return false;
            }
        } catch (error) {
            console.error("Error updating slot:", error);
            toast.error(error.response?.data?.message || "Erreur serveur");
            return false;
        }
    };

    // Fonction pour supprimer un créneau
    const handleDeleteSlot = async (slotId) => {
        try {
            const response = await axios.post(
                "http://localhost:4000/api/doctor/remove-slot",
                { slotId },
                { headers: { dToken } }
            );

            if (response.data?.success) {
                toast.success("Créneau supprimé avec succès");
                await getDoctorSlots();
                return true;
            } else {
                toast.error(response.data?.message || "Erreur lors de la suppression");
                return false;
            }
        } catch (error) {
            console.error("Error deleting slot:", error);
            toast.error(error.response?.data?.message || "Erreur serveur");
            return false;
        }
    };

    // Fonction pour récupérer les rendez-vous
    const getAppointments = async () => {
        try {
            const response = await axios.get("http://localhost:4000/api/doctor/appointments", {
                headers: { dToken }
            });

            if (response.data?.success) {
                setAppointments(response.data.appointments.reverse());
            } else {
                toast.error(response.data?.message || "Erreur lors de la récupération des rendez-vous");
            }
        } catch (error) {
            console.error("Error fetching appointments:", error);
            toast.error(error.response?.data?.message || "Erreur serveur");
        }
    };

    // Fonction pour annuler un rendez-vous
    const cancelAppointment = async (appointmentId) => {
        try {
            const response = await axios.post(
                "http://localhost:4000/api/doctor/cancel-appointment",
                { appointmentId },
                { headers: { dToken } }
            );

            if (response.data?.success) {
                toast.success(response.data.message);
                await getAppointments();
                await getDashData();
            } else {
                toast.error(response.data?.message || "Erreur lors de l'annulation");
            }
        } catch (error) {
            console.error("Error cancelling appointment:", error);
            toast.error(error.response?.data?.message || "Erreur serveur");
        }
    };

    // Fonction pour compléter un rendez-vous
    const completeAppointment = async (appointmentId) => {
        try {
            const response = await axios.post(
                "http://localhost:4000/api/doctor/complete-appointment",
                { appointmentId },
                { headers: { dToken } }
            );

            if (response.data?.success) {
                toast.success(response.data.message);
                await getAppointments();
                await getDashData();
            } else {
                toast.error(response.data?.message || "Erreur lors de la complétion");
            }
        } catch (error) {
            console.error("Error completing appointment:", error);
            toast.error(error.response?.data?.message || "Erreur serveur");
        }
    };

    // Fonction pour récupérer les données du tableau de bord
    const getDashData = async () => {
        try {
            const response = await axios.get("http://localhost:4000/api/doctor/dashboard", {
                headers: { dToken }
            });

            if (response.data?.success) {
                setDashData(response.data.dashData);
            } else {
                toast.error(response.data?.message || "Erreur lors de la récupération des données");
            }
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
            toast.error(error.response?.data?.message || "Erreur serveur");
        }
    };

    // Fonction pour récupérer le profil
    const getProfileData = async () => {
        try {
            const response = await axios.get("http://localhost:4000/api/doctor/profile", {
                headers: { dToken }
            });

            if (response.data?.success) {
                setProfileData(response.data.profileData);
            } else {
                toast.error(response.data?.message || "Erreur lors de la récupération du profil");
            }
        } catch (error) {
            console.error("Error fetching profile:", error);
            toast.error(error.response?.data?.message || "Erreur serveur");
        }
    };

    // Valeurs fournies par le contexte
    const value = {
        dToken,
        setDToken,
        appointments,
        getAppointments,
        cancelAppointment,
        completeAppointment,
        dashData,
        getDashData,
        profileData,
        setProfileData,
        getProfileData,
        doctorSlots,
        getDoctorSlots,
        handleUpdateSlot, // Nouvelle fonction ajoutée
        handleDeleteSlot
    };

    return (
        <DoctorContext.Provider value={value}>
            {props.children}
        </DoctorContext.Provider>
    );
};

export default DoctorContextProvider;