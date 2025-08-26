import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'

const Doctors = () => {
  const { speciality } = useParams()
  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const [searchSpeciality, setSearchSpeciality] = useState(speciality || '')
  const [searchLocation, setSearchLocation] = useState('')
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext)

  const applyFilter = () => {
    let filtered = doctors;

    // Filter by speciality
    if (searchSpeciality) {
      filtered = filtered.filter(doc => 
        doc.speciality.toLowerCase().includes(searchSpeciality.toLowerCase())
      );
    }

    // Filter by location (address)
    if (searchLocation) {
      filtered = filtered.filter(doc => 
        (doc.address.line1 && doc.address.line1.toLowerCase().includes(searchLocation.toLowerCase())) ||
        (doc.address.line2 && doc.address.line2.toLowerCase().includes(searchLocation.toLowerCase()))
      );
    }

    setFilterDoc(filtered);
  }

  const handleSearch = (e) => {
    e.preventDefault();
    applyFilter();
  }

  const clearFilters = () => {
    setSearchSpeciality('');
    setSearchLocation('');
    setFilterDoc(doctors);
  }

  useEffect(() => {
    if (speciality) {
      setSearchSpeciality(speciality);
    }
    applyFilter();
  }, [doctors, speciality])

  // Get unique specialities for the filter dropdown
  const specialities = [...new Set(doctors.map(doc => doc.speciality))];

  return (
    <div>
      <p className='text-gray-600'>Rechercher les docteur par spécialité et localisation.</p>
      
      {/* Search Form */}
      <form onSubmit={handleSearch} className='mt-6'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Spécialité</label>
            <select 
              value={searchSpeciality}
              onChange={(e) => setSearchSpeciality(e.target.value)}
              className='w-full p-2 border border-gray-300 rounded-md'
            >
              <option value=''>Toutes les spécialités</option>
              {specialities.map((spec, index) => (
                <option key={index} value={spec}>{spec}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Localisation</label>
            <input
              type='text'
              placeholder='Ville, adresse...'
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              className='w-full p-2 border border-gray-300 rounded-md'
            />
          </div>
          
          <div className='flex items-end'>
            <div className='flex gap-2'>
              <button 
                type='submit'
                className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600'
              >
                Rechercher
              </button>
              <button 
                type='button'
                onClick={clearFilters}
                className='bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400'
              >
                Effacer
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
        <button onClick={() => setShowFilter(!showFilter)} className={`py-1 px-3 border rounded text-sm  transition-all sm:hidden ${showFilter ? 'bg-primary text-white' : ''}`}>Filters</button>
        <div className={`flex-col gap-4 text-sm text-gray-600 ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          <p onClick={() => setSearchSpeciality('General physician')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${searchSpeciality === 'General physician' ? 'bg-[#E2E5FF] text-black ' : ''}`}>Generaliste</p>
          <p onClick={() => setSearchSpeciality('Gynecologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${searchSpeciality === 'Gynecologist' ? 'bg-[#E2E5FF] text-black ' : ''}`}>Gynecologue</p>
          <p onClick={() => setSearchSpeciality('Dermatologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${searchSpeciality === 'Dermatologist' ? 'bg-[#E2E5FF] text-black ' : ''}`}>Dermatologue</p>
          <p onClick={() => setSearchSpeciality('Pediatricians')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${searchSpeciality === 'Pediatricians' ? 'bg-[#E2E5FF] text-black ' : ''}`}>Pediatre</p>
          <p onClick={() => setSearchSpeciality('Neurologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${searchSpeciality === 'Neurologist' ? 'bg-[#E2E5FF] text-black ' : ''}`}>Neurologue</p>
          <p onClick={() => setSearchSpeciality('Gastroenterologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${searchSpeciality === 'Gastroenterologist' ? 'bg-[#E2E5FF] text-black ' : ''}`}>Gastroenterologue</p>
        </div>
        <div className='w-full'>
          {filterDoc.length > 0 ? (
            <div className='w-full grid grid-cols-auto gap-4 gap-y-6'>
              {filterDoc.map((item, index) => (
                <div onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} className='border border-[#C9D8FF] rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={index}>
                  <img className='bg-[#EAEFFF]' src={item.image} alt="" />
                  <div className='p-4'>
                    <div className={`flex items-center gap-2 text-sm text-center ${item.available ? 'text-green-500' : "text-gray-500"}`}>
                      <p className={`w-2 h-2 rounded-full ${item.available ? 'bg-green-500' : "bg-gray-500"}`}></p><p>{item.available ? 'Available' : "Not Available"}</p>
                    </div>
                    <p className='text-[#262626] text-lg font-medium'>{item.name}</p>
                    <p className='text-[#5C5C5C] text-sm'>{item.speciality}</p>
                    <p className='text-[#5C5C5C] text-sm mt-1'>
                      {item.address.line1}{item.address.line2 ? `, ${item.address.line2}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className='text-center py-10'>
              <p className='text-gray-500'>Aucun médecin trouvé avec ces critères de recherche.</p>
              <button 
                onClick={clearFilters}
                className='mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600'
              >
                Effacer les filtres
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Doctors