import React, { useEffect, useContext, useState } from 'react';
import { AdminContext } from '../../context/AdminContext';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';

const PatientsList = () => {
  const { aToken } = useContext(AdminContext);
  const { backendUrl } = useContext(AppContext);
  const [patients, setPatients] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ name: '', email: '', phone: '' });

  const fetchPatients = React.useCallback(async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/admin/patients', { headers: { aToken } });
      if (data.success) setPatients(data.patients);
    } catch {}
  }, [backendUrl, aToken]);

  useEffect(() => {
    if (aToken) fetchPatients();
  }, [aToken, fetchPatients]);


  const handleEdit = (patient) => {
    setEditId(patient._id);
    setEditData({ name: patient.name, email: patient.email, phone: patient.phone });
  };

  const handleSave = async (id) => {
    try {
      const { data } = await axios.post(backendUrl + '/api/admin/update-patient', { id, ...editData }, { headers: { aToken } });
      if (data.success) {
        setEditId(null);
        fetchPatients();
      }
    } catch {}
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce patient ?')) return;
    try {
      const { data } = await axios.post(backendUrl + '/api/admin/delete-patient', { id }, { headers: { aToken } });
      if (data.success) fetchPatients();
    } catch {}
  };

  return (
    <div className="m-5 bg-white rounded-lg p-4 border">
      <h2 className="text-xl font-semibold mb-4">Liste des patients</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4">Nom</th>
              <th className="py-2 px-4">Email</th>
              <th className="py-2 px-4">Téléphone</th>
              <th className="py-2 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient._id} className="border-b">
                <td className="py-2 px-4">
                  {editId === patient._id ? (
                    <input value={editData.name} onChange={e => setEditData({ ...editData, name: e.target.value })} className="border rounded p-1" />
                  ) : patient.name}
                </td>
                <td className="py-2 px-4">
                  {editId === patient._id ? (
                    <input value={editData.email} onChange={e => setEditData({ ...editData, email: e.target.value })} className="border rounded p-1" />
                  ) : patient.email}
                </td>
                <td className="py-2 px-4">
                  {editId === patient._id ? (
                    <input value={editData.phone} onChange={e => setEditData({ ...editData, phone: e.target.value })} className="border rounded p-1" />
                  ) : patient.phone}
                </td>
                <td className="py-2 px-4 flex gap-2">
                  {editId === patient._id ? (
                    <>
                      <button className="bg-green-500 text-white px-2 rounded" onClick={() => handleSave(patient._id)}>Enregistrer</button>
                      <button className="bg-gray-300 px-2 rounded" onClick={() => setEditId(null)}>Annuler</button>
                    </>
                  ) : (
                    <>
                      <button className="bg-blue-500 text-white px-2 rounded" onClick={() => handleEdit(patient)}>Modifier</button>
                      <button className="bg-red-500 text-white px-2 rounded" onClick={() => handleDelete(patient._id)}>Supprimer</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatientsList;
