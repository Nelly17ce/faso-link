import React from 'react'
import { useContext, useEffect, useState } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

const DoctorAppointments = () => {
  const { dToken, appointments, getAppointments, cancelAppointment, completeAppointment } = useContext(DoctorContext)
  const { slotDateFormat, calculateAge, currency, backendUrl } = useContext(AppContext)

  // États pour la gestion des créneaux
  const [activeTab, setActiveTab] = useState('appointments')
  const [doctorSlots, setDoctorSlots] = useState([])
  
  // États pour la génération automatique des créneaux
  const [generationData, setGenerationData] = useState({
    date: '',
    startTime: '09:00',
    endTime: '17:00',
    duration: 30
  })

  // Charger les données selon l'onglet actif
  useEffect(() => {
    if (dToken) {
      if (activeTab === 'appointments') {
        getAppointments()
      } else {
        fetchDoctorSlots()
      }
    }
  }, [dToken, activeTab])

  // Récupérer les créneaux du médecin
  const fetchDoctorSlots = async () => {
    try {
      const { data } = await axios.get(backendUrl+'/api/doctor/my-slots', { headers: { dToken } })
      if (data.success) {
        setDoctorSlots(data.slots)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  // Supprimer un créneau
  const handleDeleteSlot = async (slotId) => {
    try {
      const { data } = await axios.post(backendUrl+'/api/doctor/remove-slot', { slotId }, { headers: { dToken } })
      if (data.success) {
        toast.success('Créneau supprimé avec succès')
        fetchDoctorSlots()
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  // Générer automatiquement des créneaux
  const handleGenerateSlots = async () => {
    try {
      if (!generationData.date) {
        toast.warning('Veuillez sélectionner une date')
        return
      }

      const { data } = await axios.post(
        `${backendUrl}/api/doctor/generate-slots`,
        generationData,
        { headers: { dToken } }
      )
      
      if (data.success) {
        toast.success(data.message)
        fetchDoctorSlots()
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>All Appointments</p>

      {/* Onglets de navigation */}
      <div className="flex gap-4 mb-4">
        <button 
          onClick={() => setActiveTab('appointments')} 
          className={`py-2 px-4 ${activeTab === 'appointments' ? 'bg-primary text-white' : 'bg-gray-200'}`}
        >
          Mes Rendez-vous
        </button>
        <button 
          onClick={() => setActiveTab('slots')} 
          className={`py-2 px-4 ${activeTab === 'slots' ? 'bg-primary text-white' : 'bg-gray-200'}`}
        >
          Mes Créneaux
        </button>
      </div>

      {/* Contenu des onglets */}
      {activeTab === 'slots' ? (
        <div className="bg-white p-4 rounded border mb-4">
          <h3 className="font-medium mb-3">Générer des Créneaux Automatiquement</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
            <div>
              <label className="block text-sm mb-1">Date</label>
              <input 
                type="date" 
                className="border p-2 rounded w-full"
                value={generationData.date}
                onChange={(e) => setGenerationData({...generationData, date: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Heure de début</label>
              <input 
                type="time" 
                className="border p-2 rounded w-full"
                value={generationData.startTime}
                onChange={(e) => setGenerationData({...generationData, startTime: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Heure de fin</label>
              <input 
                type="time" 
                className="border p-2 rounded w-full"
                value={generationData.endTime}
                onChange={(e) => setGenerationData({...generationData, endTime: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Durée (minutes)</label>
              <input 
                type="number" 
                className="border p-2 rounded w-full"
                value={generationData.duration}
                onChange={(e) => setGenerationData({...generationData, duration: e.target.value})} 
                min="15"
                step="15"
              />
            </div>
          </div>
          <button 
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={handleGenerateSlots}
          >
            Générer les Créneaux
          </button>

          <h3 className="font-medium mb-3 mt-4">Mes Créneaux Disponibles</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {doctorSlots.map((slot, index) => (
              <div key={index} className="border p-2 rounded flex justify-between items-center">
                <p>{slot.date} | {slot.startTime}-{slot.endTime}</p>
                <button 
                  onClick={() => handleDeleteSlot(slot._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className='bg-white border rounded text-sm max-h-[80vh] overflow-y-scroll'>
          <div className='max-sm:hidden grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-1 py-3 px-6 border-b'>
            <p>#</p>
            <p>Patient</p>
            <p>Payment</p>
            <p>Age</p>
            <p>Date & Time</p>
            <p>Fees</p>
            <p>Action</p>
          </div>
          {appointments.map((item, index) => (
            <div className='flex flex-wrap justify-between max-sm:gap-5 max-sm:text-base sm:grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-1 items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50' key={index}>
              <p className='max-sm:hidden'>{index}</p>
              <div className='flex items-center gap-2'>
                <img src={item.userData.image} className='w-8 rounded-full' alt="" /> <p>{item.userData.name}</p>
              </div>
              <div>
                <p className='text-xs inline border border-primary px-2 rounded-full'>
                  {item.payment?'Online':'CASH'}
                </p>
              </div>
              <p className='max-sm:hidden'>{calculateAge(item.userData.dob)}</p>
              <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
              <p>{currency}{item.amount}</p>
              {item.cancelled
                ? <p className='text-red-400 text-xs font-medium'>Cancelled</p>
                : item.isCompleted
                  ? <p className='text-green-500 text-xs font-medium'>Completed</p>
                  : <div className='flex'>
                    <img onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer' src={assets.cancel_icon} alt="" />
                    <img onClick={() => completeAppointment(item._id)} className='w-10 cursor-pointer' src={assets.tick_icon} alt="" />
                  </div>
              }
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DoctorAppointments