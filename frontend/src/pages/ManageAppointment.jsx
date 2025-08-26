import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate, useParams } from 'react-router-dom'
import { assets } from '../assets/assets'

const ManageAppointment = () => {
    const { token, backendUrl, doctors, getDoctorsData } = useContext(AppContext)
    const { appointmentId } = useParams()
    const navigate = useNavigate()
    
    const [appointment, setAppointment] = useState(null)
    const [docInfo, setDocInfo] = useState(null)
    const [docSlots, setDocSlots] = useState([])
    const [slotIndex, setSlotIndex] = useState(0)
    const [slotTime, setSlotTime] = useState('')
    const [loading, setLoading] = useState(true)
    const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
    
    // Get appointment details
    const getAppointmentDetails = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } })
            if (data.success) {
                const appointmentData = data.appointments.find(app => app._id === appointmentId)
                if (appointmentData) {
                    setAppointment(appointmentData)
                    setDocInfo(appointmentData.docData)
                    // Set the current slot as selected
                    setSlotTime(appointmentData.slotTime)
                } else {
                    toast.error("Appointment not found")
                    navigate('/my-appointments')
                }
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }
    
    // Get available slots for the doctor
    const getAvailableSlots = async () => {
        if (!docInfo) return;
        
        try {
            const { data } = await axios.get(`${backendUrl}/api/doctor/available-slots/${docInfo._id}`);
            if (data.success) {
                // Formatage des créneaux pour correspondre à l'attente du composant
                const formattedSlots = data.slots.map(slot => ({
                    datetime: new Date(slot.date),
                    time: slot.startTime,
                    _id: slot._id
                }));
                
                // Groupement par jour si nécessaire
                const groupedSlots = groupByDay(formattedSlots);
                setDocSlots(groupedSlots);
            }
        } catch (error) {
            console.error("Erreur getAvailableSlots:", error);
            toast.error("Erreur lors de la récupération des créneaux");
        }
    };
    
    // Helper function pour grouper par jour
    const groupByDay = (slots) => {
        const groups = {};
        slots.forEach(slot => {
            const dateKey = slot.datetime.toDateString();
            if (!groups[dateKey]) {
                groups[dateKey] = [];
            }
            groups[dateKey].push(slot);
        });
        return Object.values(groups);
    };
    
    // Update appointment
    const updateAppointment = async () => {
        if (!slotTime) {
            toast.error("Please select a time slot")
            return
        }
        
        try {
            const date = docSlots[slotIndex][0].datetime
            
            let day = date.getDate()
            let month = date.getMonth() + 1
            let year = date.getFullYear()
            
            const slotDate = day + "_" + month + "_" + year
            
            // First cancel the existing appointment
            const cancelData = await axios.post(backendUrl + '/api/user/cancel-appointment', { 
                appointmentId 
            }, { headers: { token } })
            
            if (cancelData.data.success) {
                // Then book a new appointment
                const bookData = await axios.post(backendUrl + '/api/user/book-appointment', { 
                    docId: docInfo._id, 
                    slotDate, 
                    slotTime 
                }, { headers: { token } })
                
                if (bookData.data.success) {
                    toast.success("Appointment updated successfully")
                    getDoctorsData()
                    navigate('/my-appointments')
                } else {
                    toast.error(bookData.data.message)
                    // If booking fails, we should try to restore the original appointment
                    // This would require additional backend support
                }
            } else {
                toast.error(cancelData.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }
    
    // Cancel appointment
    const cancelAppointment = async () => {
        if (window.confirm("Are you sure you want to cancel this appointment?")) {
            try {
                const { data } = await axios.post(backendUrl + '/api/user/cancel-appointment', { 
                    appointmentId 
                }, { headers: { token } })
                
                if (data.success) {
                    toast.success("Appointment cancelled successfully")
                    getDoctorsData()
                    navigate('/my-appointments')
                } else {
                    toast.error(data.message)
                }
            } catch (error) {
                console.log(error)
                toast.error(error.message)
            }
        }
    }
    
    useEffect(() => {
        if (token) {
            getAppointmentDetails()
        }
    }, [token, appointmentId])
    
    useEffect(() => {
        if (docInfo) {
            getAvailableSlots()
        }
    }, [docInfo])
    
    if (loading) {
        return <div className="text-center py-10">Loading...</div>
    }
    
    if (!appointment) {
        return <div className="text-center py-10">Appointment not found</div>
    }
    
    return (
        <div className="pt-5">
            <h2 className="text-2xl font-bold mb-6">Manage Appointment</h2>
            
            {/* Appointment Details */}
            <div className="border border-[#ADADAD] rounded-lg p-6 mb-8 bg-white">
                <div className="flex flex-col sm:flex-row gap-6">
                    <img className="w-32 h-32 rounded-full" src={docInfo?.image} alt="" />
                    <div>
                        <p className="text-2xl font-medium text-gray-700">{docInfo?.name}</p>
                        <p className="text-gray-600">{docInfo?.speciality}</p>
                        <p className="text-gray-600 mt-2">
                            Date: {appointment.slotDate.split('_').reverse().join('-')} at {appointment.slotTime}
                        </p>
                        <div className="flex gap-4 mt-4">
                            <button 
                                onClick={cancelAppointment}
                                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
                            >
                                Cancel Appointment
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Reschedule Section */}
            <div className="border border-[#ADADAD] rounded-lg p-6 bg-white">
                <h3 className="text-xl font-semibold mb-4">Reschedule Appointment</h3>
                
                {docSlots.length > 0 ? (
                    <>
                        {/* Booking slots */}
                        <div className="font-medium text-[#565656]'">
                            <p>Select a new date:</p>
                            <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
                                {docSlots.map((item, index) => (
                                    <div 
                                        onClick={() => setSlotIndex(index)} 
                                        key={index} 
                                        className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-primary text-white' : 'border border-[#DDDDDD]'}`}
                                    >
                                        <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                                        <p>{item[0] && item[0].datetime.getDate()}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        <div className="mt-6">
                            <p>Select a new time:</p>
                            <div className="flex items-center gap-3 w-full overflow-x-scroll mt-4">
                                {docSlots[slotIndex]?.map((item, index) => (
                                    <p 
                                        onClick={() => setSlotTime(item.time)} 
                                        key={index} 
                                        className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-primary text-white' : 'text-[#949494] border border-[#B4B4B4]'}`}
                                    >
                                        {item.time.toLowerCase()}
                                    </p>
                                ))}
                            </div>
                        </div>
                        
                        <button 
                            onClick={updateAppointment}
                            className="bg-primary text-white text-sm font-light px-8 py-3 rounded-full my-6"
                        >
                            Update Appointment
                        </button>
                    </>
                ) : (
                    <p className="text-gray-500">No available slots for this doctor</p>
                )}
            </div>
        </div>
    )
}

export default ManageAppointment