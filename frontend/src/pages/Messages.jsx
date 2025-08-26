import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Messages = () => {
  const { token, backendUrl, doctors, userData } = useContext(AppContext);
  const [selectedContact, setSelectedContact] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [contacts, setContacts] = useState([]);

  // Get list of doctors as contacts
  useEffect(() => {
    if (doctors.length > 0) {
      setContacts(doctors);
    }
  }, [doctors]);

  // Get messages when a contact is selected
  useEffect(() => {
    if (selectedContact && token) {
      getMessages();
    }
  }, [selectedContact, token]);

  const getMessages = async () => {
    try {
      const { data } = await axios.post(backendUrl + '/api/message/get', {
        userId: userData._id,
        contactId: selectedContact._id,
        userType: 'user',
        contactType: 'doctor'
      }, { headers: { token } });

      if (data.success) {
        setMessages(data.messages);
        // Mark messages as read
        markAsRead();
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const markAsRead = async () => {
    try {
      await axios.post(backendUrl + '/api/message/read', {
        userId: userData._id,
        contactId: selectedContact._id,
        userType: 'user',
        contactType: 'doctor'
      }, { headers: { token } });
    } catch (error) {
      console.log(error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      const { data } = await axios.post(backendUrl + '/api/message/send', {
        senderId: userData._id,
        receiverId: selectedContact._id,
        content: newMessage,
        senderType: 'user',
        receiverType: 'doctor'
      }, { headers: { token } });

      if (data.success) {
        setNewMessage('');
        // Refresh messages
        getMessages();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <div className="flex flex-col h-[80vh]">
      <h2 className="text-2xl font-bold mb-6">Messages</h2>
      
      <div className="flex flex-1 border rounded-lg overflow-hidden">
        {/* Contacts sidebar */}
        <div className="w-1/3 border-r bg-gray-50 overflow-y-auto">
          <h3 className="font-semibold p-4 border-b">Contacts</h3>
          {contacts.map((contact) => (
            <div 
              key={contact._id}
              className={`flex items-center p-4 cursor-pointer hover:bg-blue-50 ${selectedContact && selectedContact._id === contact._id ? 'bg-blue-100' : ''}`}
              onClick={() => setSelectedContact(contact)}
            >
              <img src={contact.image} alt={contact.name} className="w-10 h-10 rounded-full mr-3" />
              <div>
                <p className="font-medium">{contact.name}</p>
                <p className="text-sm text-gray-500">{contact.speciality}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Messages area */}
        <div className="flex-1 flex flex-col">
          {selectedContact ? (
            <>
              <div className="p-4 border-b flex items-center">
                <img src={selectedContact.image} alt={selectedContact.name} className="w-10 h-10 rounded-full mr-3" />
                <h3 className="font-semibold">{selectedContact.name}</h3>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 bg-gray-100">
                {messages.map((message) => (
                  <div 
                    key={message._id} 
                    className={`mb-4 ${message.senderId === userData._id ? 'text-right' : 'text-left'}`}
                  >
                    <div 
                      className={`inline-block p-3 rounded-lg max-w-xs ${message.senderId === userData._id ? 'bg-blue-500 text-white' : 'bg-white'}`}
                    >
                      {message.content}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                ))}
              </div>
              
              <div className="p-4 border-t">
                <div className="flex">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 border rounded-l-lg p-2"
                  />
                  <button
                    onClick={sendMessage}
                    className="bg-blue-500 text-white px-4 py-2 rounded-r-lg"
                  >
                    Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              Select a contact to start messaging
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;