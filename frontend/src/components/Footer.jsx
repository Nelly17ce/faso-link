import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10ss'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sms'>
               {/*--------Left section --------*/}
            <div>
               <img className='mb-5 w-40 ' src={assets.logo} alt="" />
               <p className='w-full md:w-2/3 text-gray-600' >"Find My Doctor - Votre plateforme de gestion de rendez-vous médicaux en ligne. 
Simplifiez la prise de rendez-vous avec vos professionnels de santé et gérez vos consultations en toute simplicité."</p>
            </div>
              {/*--------Center section --------*/}
         <div>
           <p className='text-xl font-medium mb-5s'>Services</p>
           <ul className='flex flex-col gap-2 text-gray-600'>
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
           </ul>
         </div>
               {/*--------Right section --------*/}
         <div> 
            <p className='text-xl font-medium mb-5s'>Nous contacter</p>
            <ul className='flex flex-col gap-2 text-gray-600s' >  
                <li>+266 73292087</li>
                <li>nellyoceanneguiguemde@gmail.com</li>

            </ul>
        </div>
        </div>
         {/*--------copyright text --------*/}

         <div>
           <hr/>
           <p className='py-5 text-sm text-center'>Nelly2025@Find My Doctor. Tous droits réservés </p>
        </div>
    </div>
  )
}

export default Footer