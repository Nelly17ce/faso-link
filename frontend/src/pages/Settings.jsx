import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const Settings = () => {
  const { userData } = useContext(AppContext);
  const [lang, setLang] = useState('fr');
  const [supportMsg, setSupportMsg] = useState('');

  const handleSupport = (e) => {
    e.preventDefault();
    // Envoyer le message au support (à implémenter côté backend)
    setSupportMsg('');
    alert('Message envoyé au support !');
  };

  return (
    <div className="m-5 max-w-2xl mx-auto bg-white rounded-lg p-6 border">
      <h2 className="text-xl font-semibold mb-4">Paramètres</h2>
      <div className="mb-4">
        <label className="block mb-1 font-medium">Langue</label>
        <select className="border rounded px-2 py-1" value={lang} onChange={e => setLang(e.target.value)}>
          <option value="fr">Français</option>
          <option value="en">English</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-medium">Sécurité</label>
        <p className="text-gray-500 text-sm">Pour modifier votre mot de passe ou activer la double authentification, contactez le support.</p>
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-medium">Support</label>
        <form onSubmit={handleSupport} className="flex gap-2">
          <input className="flex-1 border rounded p-2" placeholder="Votre message..." value={supportMsg} onChange={e => setSupportMsg(e.target.value)} />
          <button className="bg-blue-500 text-white px-4 rounded" type="submit">Envoyer</button>
        </form>
      </div>
    </div>
  );
};

export default Settings;
