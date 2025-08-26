import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
    return (
 <div 
            className='flex flex-col md:flex-row flex-wrap  rounded-lg px-6 md:px-10 lg:px-20'
            style={{backgroundImage: `url(${assets.A})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
        >
            {/* --------- Header Left --------- */}
            <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'>
                <p className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>
                  Consultez des médecins qualifiés en prenant rendez-vous en ligne
                </p>
                <div className='flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light'>
                    <p>Trouvez votre médecin en quelques clics ! 
                         <br className='hidden sm:block' /> "Find My Doctor vous connecte aux professionnels de santé près de chez vous 
                         et vous permet de gérer facilement tous vos rendez-vous médicaux.
                         Une santé plus simple, pour tous."</p>                </div>
                <a href='#speciality' className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-[#595959] text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300'>
                    Prendre un rendez-vous <img className='w-3' src={assets.arrow_icon} alt="" />
                </a>
            </div>

            {/* --------- Header Right --------- */}
            <div className='md:w-1/2 relative'>
            </div>
        </div>
    )
}

export default Header