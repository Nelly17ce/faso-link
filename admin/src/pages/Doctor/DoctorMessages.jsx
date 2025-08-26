import React, { useContext, useEffect, useState } from 'react';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';

const DoctorMessages = () => {
  const { dToken } = useContext(DoctorContext);
  const { backendUrl } = useContext(AppContext);
  const [conversations, setConversations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState('');

  const fetchConversations = React.useCallback(async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/doctor/conversations', { headers: { dToken } });
      if (data.success) setConversations(data.conversations);
    } catch {
      // Optionnel: afficher une erreur
    }
  }, [backendUrl, dToken]);

  useEffect(() => {
    if (dToken) fetchConversations();
  }, [dToken, fetchConversations]);


  const fetchMessages = async (convId) => {
    setSelected(convId);
    try {
      const { data } = await axios.get(backendUrl + '/api/doctor/messages/' + convId, { headers: { dToken } });
      if (data.success) setMessages(data.messages);
    } catch {
      // Optionnel: afficher une erreur
    }
  };

  const sendMessage = async () => {
    if (!newMsg.trim()) return;
    try {
      const { data } = await axios.post(backendUrl + '/api/doctor/send-message', { convId: selected, text: newMsg }, { headers: { dToken } });
      if (data.success) {
        setMessages([...messages, { sender: 'doctor', text: newMsg, createdAt: new Date() }]);
        setNewMsg('');
      }
    } catch {
      // Optionnel: afficher une erreur
    }
  };

  return (
    <div className="m-5 bg-white rounded-lg p-4 border flex gap-4">
      <div className="w-1/3 border-r pr-4">
        <h2 className="text-lg font-semibold mb-2">Patients</h2>
        <ul>
          {conversations.map((conv) => (
            <li key={conv._id} className={`p-2 cursor-pointer rounded ${selected === conv._id ? 'bg-blue-100' : ''}`} onClick={() => fetchMessages(conv._id)}>
              {conv.patientName}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex-1 flex flex-col">
        <h2 className="text-lg font-semibold mb-2">Messagerie</h2>
        <div className="flex-1 overflow-y-auto border rounded p-2 mb-2 bg-gray-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`mb-1 ${msg.sender === 'doctor' ? 'text-right' : 'text-left'}`}>
              <span className={`inline-block px-2 py-1 rounded ${msg.sender === 'doctor' ? 'bg-blue-200' : 'bg-gray-200'}`}>{msg.text}</span>
              <div className="text-xs text-gray-400">{new Date(msg.createdAt).toLocaleTimeString()}</div>
            </div>
          ))}
        </div>
        {selected && (
          <div className="flex gap-2">
            <input className="flex-1 border rounded p-2" value={newMsg} onChange={e => setNewMsg(e.target.value)} placeholder="Votre message..." />
            <button className="bg-blue-500 text-white px-4 rounded" onClick={sendMessage}>Envoyer</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorMessages;
