import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 text-[#707070]'>
        <p>A propos <span className='text-gray-700 font-semibold'>DE NOUS</span></p>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-12'>
        <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>Find My Doctor est votre allié de confiance pour simplifier la gestion de votre santé</p>
          <b className='text-gray-800'>Notre Vision</b>
          <p>Find My Doctor est de créer une expérience de santé fluide pour chaque utilisateur. Nous visons à combler le fossé entre les patients et les professionnels de santé, afin de vous permettre d’accéder plus facilement aux soins dont vous avez besoin, au moment où vous en avez besoin.
          </p>
        </div>
      </div>

      <div className='text-xl my-4'>
        <p>Pourquoi <span className='text-gray-700 font-semibold'>nous choisir</span></p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>EFFICACITER:</b>
          <p>Une prise de rendez-vous simplifiée, adaptée à votre emploi du temps chargé.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>AVANTAGE: </b>
          <p>Accédez à un réseau de professionnels de santé de confiance près de chez vous.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>PERSONALISATION:</b>
          <p >Des recommandations personnalisées et des rappels pour vous aider à prendre soin de votre santé.</p>
        </div>
      </div>

    </div>
  )
}

export default About