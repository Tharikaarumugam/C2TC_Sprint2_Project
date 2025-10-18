import React, { useState, useEffect } from 'react';
import './App.css';
import AdminForm from './components/AdminForm';
import AdminList from './components/AdminList';

const App = () => {
  const [admins, setAdmins] = useState([]);
  const [editingAdmin, setEditingAdmin] = useState(null);

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      const response = await fetch('http://localhost:8080/adminservice');
      const data = await response.json();
      setAdmins(data);
    } catch (error) {
      console.error('Error fetching admins:', error);
    }
  };

  return (
    <div className="App">
      <h1>Admin Management System</h1>
      <AdminForm
        fetchAdmins={fetchAdmins}
        editingAdmin={editingAdmin}
        setEditingAdmin={setEditingAdmin}
      />
      <AdminList
        admins={admins}
        fetchAdmins={fetchAdmins}
        setEditingAdmin={setEditingAdmin}
      />
    </div>
  );
};

export default App;
