import React, { useEffect, useState, useContext } from 'react';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';

const PatientRecord = ({ patientId }) => {
  const { dToken } = useContext(DoctorContext);
  const { backendUrl } = useContext(AppContext);
  const [record, setRecord] = useState(null);
  const [notes, setNotes] = useState('');

  const fetchRecord = React.useCallback(async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/doctor/patient/' + patientId, { headers: { dToken } });
      if (data.success) {
        setRecord(data.record);
        setNotes(data.record.notes || '');
      }
    } catch {
      // Optionnel: afficher une erreur
    }
  }, [backendUrl, dToken, patientId]);

  useEffect(() => {
    if (dToken && patientId) fetchRecord();
  }, [dToken, patientId, fetchRecord]);


  const saveNotes = async () => {
    try {
      const { data } = await axios.post(backendUrl + '/api/doctor/patient/' + patientId + '/notes', { notes }, { headers: { dToken } });
      if (data.success) {
        setRecord({ ...record, notes });
      }
    } catch {
      // Optionnel: afficher une erreur
    }
  };

  if (!record) return <div className="p-4">Chargement du dossier patient...</div>;

  return (
    <div className="p-4 bg-white rounded border">
      <h2 className="text-xl font-semibold mb-2">Dossier Patient</h2>
      <div className="mb-2"><span className="font-medium">Nom:</span> {record.name}</div>
      <div className="mb-2"><span className="font-medium">Âge:</span> {record.age}</div>
      <div className="mb-2"><span className="font-medium">Antécédents:</span> {record.history}</div>
      <div className="mb-2"><span className="font-medium">Notes du médecin:</span></div>
      <textarea className="w-full border rounded p-2 mb-2" rows={4} value={notes} onChange={e => setNotes(e.target.value)} />
      <button className="bg-blue-500 text-white px-4 py-1 rounded" onClick={saveNotes}>Enregistrer les notes</button>
    </div>
  );
};

export default PatientRecord;
