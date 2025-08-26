import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";

// API for doctor Login 
const loginDoctor = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await doctorModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, message: "Invalid credentials" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (isMatch) {
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
            res.json({ success: true, token })
        } else {
            res.json({ success: false, message: "Invalid credentials" })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get doctor appointments for doctor panel
const appointmentsDoctor = async (req, res) => {
    try {
    const docId = req.docId
    const appointments = await appointmentModel.find({ docId })
        res.json({ success: true, appointments })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to cancel appointment for doctor panel
const appointmentCancel = async (req, res) => {
    try {
        const { appointmentId } = req.body
        const docId = req.docId
        const appointmentData = await appointmentModel.findById(appointmentId)
        if (appointmentData && appointmentData.docId === docId) {
            await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true })
            return res.json({ success: true, message: 'Appointment Cancelled' })
        }
        res.json({ success: false, message: 'Appointment Cancelled' })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to mark appointment completed for doctor panel
const appointmentComplete = async (req, res) => {
    try {
        const { appointmentId } = req.body
        const docId = req.docId
        const appointmentData = await appointmentModel.findById(appointmentId)
        if (appointmentData && appointmentData.docId === docId) {
            await appointmentModel.findByIdAndUpdate(appointmentId, { isCompleted: true })
            return res.json({ success: true, message: 'Appointment Completed' })
        }
        res.json({ success: false, message: 'Appointment Cancelled' })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get all doctors list for Frontend
const doctorList = async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select(['-password', '-email'])
        res.json({ success: true, doctors })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to change doctor availablity for Admin and Doctor Panel
const changeAvailablity = async (req, res) => {
    try {
    const docId = req.docId
    const docData = await doctorModel.findById(docId)
    await doctorModel.findByIdAndUpdate(docId, { available: !docData.available })
        res.json({ success: true, message: 'Availablity Changed' })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get doctor profile for  Doctor Panel
const doctorProfile = async (req, res) => {
    try {
    const docId = req.docId
    const profileData = await doctorModel.findById(docId).select('-password')
        res.json({ success: true, profileData })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to update doctor profile data from  Doctor Panel
const updateDoctorProfile = async (req, res) => {
    try {
    const { fees, address, available, about } = req.body
    const docId = req.docId
    await doctorModel.findByIdAndUpdate(docId, { fees, address, available , about})
        res.json({ success: true, message: 'Profile Updated' })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get dashboard data for doctor panel
const doctorDashboard = async (req, res) => {
    try {
    const docId = req.docId
    const appointments = await appointmentModel.find({ docId })

        let earnings = 0
        appointments.map((item) => {
            if (item.isCompleted || item.payment) {
                earnings += item.amount
            }
        })

        let patients = []
        appointments.map((item) => {
            if (!patients.includes(item.userId)) {
                patients.push(item.userId)
            }
        })

        const dashData = {
            earnings,
            appointments: appointments.length,
            patients: patients.length,
            latestAppointments: appointments.reverse()
        }

        res.json({ success: true, dashData })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
};


const removeAvailabilitySlot = async (req, res) => {
    try {
        const { slotId } = req.body;
        const docId = req.docId;
        await doctorModel.findByIdAndUpdate(docId, {
            $pull: { availabilitySlots: { _id: slotId } }
        });
        res.json({ success: true, message: "Créneau supprimé" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Pour les patients - slots disponibles
const getAvailableSlots = async (req, res) => {
    try {
        const { docId } = req.params; 
        const doctor = await doctorModel.findById(docId);
        
        if (!doctor) {
            return res.json({ success: false, message: "Médecin non trouvé" });
        }

        res.json({ 
            success: true, 
            slots: doctor.availabilitySlots.filter(slot => !slot.isBooked)
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Pour le médecin - tous ses slots
const getDoctorSlots = async (req, res) => {
    try {
        const { docId } = req.body;
        const doctor = await doctorModel.findById(docId);
        res.json({ success: true, slots: doctor.availabilitySlots });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

const updateAvailabilitySlot = async (req, res) => {
    try {
        const { docId, slotId, newDate, newStartTime, newEndTime } = req.body;
        const doctor = await doctorModel.findById(docId);
        const slotToUpdate = doctor.availabilitySlots.id(slotId);

        if (!slotToUpdate) {
            return res.json({ success: false, message: "Créneau introuvable" });
        }

        slotToUpdate.date = newDate || slotToUpdate.date;
        slotToUpdate.startTime = newStartTime || slotToUpdate.startTime;
        slotToUpdate.endTime = newEndTime || slotToUpdate.endTime;

        await doctor.save();
        res.json({ success: true, message: "Créneau mis à jour" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

const generateTimeSlots = async (req, res) => {
    try {
        const { docId, date, startTime, endTime, duration = 30 } = req.body;
        
        // Validation des données
        if (!date || !startTime || !endTime) {
            return res.json({ success: false, message: "Tous les champs sont requis" });
        }

        const start = new Date(`${date}T${startTime}`);
        const end = new Date(`${date}T${endTime}`);
        
        if (start >= end) {
            return res.json({ success: false, message: "L'heure de fin doit être après l'heure de début" });
        }

        const slots = [];
        let currentTime = new Date(start);

        // Génération des créneaux
        while (currentTime < end) {
            const slotEnd = new Date(currentTime.getTime() + duration * 60000);
            
            if (slotEnd > end) break;

            slots.push({
                date: date,
                startTime: currentTime.toTimeString().substring(0, 5),
                endTime: slotEnd.toTimeString().substring(0, 5),
                isBooked: false
            });

            currentTime = slotEnd;
        }

        // Ajout des créneaux au médecin
        await doctorModel.findByIdAndUpdate(docId, {
            $push: { availabilitySlots: { $each: slots } }
        });

        res.json({ 
            success: true, 
            message: `${slots.length} créneaux générés`,
            slots
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export {
    loginDoctor,
    appointmentsDoctor,
    appointmentCancel,
    doctorList,
    changeAvailablity,
    appointmentComplete,
    doctorDashboard,
    doctorProfile,
    updateDoctorProfile,
    removeAvailabilitySlot,
    updateAvailabilitySlot,
    getAvailableSlots,
    getDoctorSlots,
    generateTimeSlots
};