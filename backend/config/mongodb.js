import mongoose from "mongoose";

const connectDB = async () => {
    try {
        console.log(" URL de connexion MongoDB :", process.env.MONGODB_URI); 

        const conn = await mongoose.connect(`${process.env.MONGODB_URI}`, {
       
        });

        console.log(`MongoDB connecté `);
    } catch (error) {
        console.error(` Erreur de connexion MongoDB`);
        process.exit(1);
    }
};

export default connectDB;

