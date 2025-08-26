import React, { useEffect, useState, useContext } from 'react';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';

const DoctorNotifications = () => {
  const { dToken } = useContext(DoctorContext);
  const { backendUrl } = useContext(AppContext);
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = React.useCallback(async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/doctor/notifications', { headers: { dToken } });
      if (data.success) setNotifications(data.notifications);
    } catch {
      // Optionnel: afficher une erreur
    }
  }, [backendUrl, dToken]);

  useEffect(() => {
    if (dToken) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 10000);
      return () => clearInterval(interval);
    }
  }, [dToken, fetchNotifications]);


  return (
    <div className="m-5 bg-white rounded-lg p-4 border">
      <h2 className="text-xl font-semibold mb-4">Notifications</h2>
      {notifications.length === 0 ? (
        <p className="text-gray-400">Aucune notification</p>
      ) : (
        <ul className="space-y-2">
          {notifications.map((notif, idx) => (
            <li key={idx} className="border-b pb-2">
              <span className="font-medium text-blue-700">{notif.title}</span>
              <p className="text-gray-600 text-sm">{notif.message}</p>
              <span className="text-xs text-gray-400">{new Date(notif.createdAt).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DoctorNotifications;
