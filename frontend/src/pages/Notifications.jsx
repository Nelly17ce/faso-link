import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import axios from 'axios';

const Notifications = () => {
  const { token, backendUrl } = useContext(AppContext);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (token) fetchNotifications();
  }, [token]);

  const fetchNotifications = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/user/notifications', { headers: { token } });
      if (data.success) setNotifications(data.notifications);
    } catch {}
  };

  return (
    <div className="m-5 bg-white rounded-lg p-4 border max-w-2xl mx-auto">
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

export default Notifications;
