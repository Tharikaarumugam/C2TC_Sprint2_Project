import React, { useState, useEffect } from 'react';
import './AdminForm.css';

const AdminForm = ({ fetchAdmins, editingAdmin, setEditingAdmin }) => {
  const [adminId, setAdminId] = useState('');
  const [adminName, setAdminName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('Active');

  // Populate form when editing
  useEffect(() => {
    if (editingAdmin) {
      setAdminId(editingAdmin.adminId);
      setAdminName(editingAdmin.adminName);
      setEmail(editingAdmin.email);
      setPassword(''); // Hide existing password
      setPhone(editingAdmin.phone || '');
      setRole(editingAdmin.role || '');
      setStatus(editingAdmin.status || 'Active');
    } else {
      setAdminId('');
      setAdminName('');
      setEmail('');
      setPassword('');
      setPhone('');
      setRole('');
      setStatus('Active');
    }
  }, [editingAdmin]);

  // Handle submit (POST or PUT)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const admin = {
      adminName: adminName.trim(),
      email: email.trim(),
      password: password.trim(),
      phone: phone.trim(),
      role: role.trim(),
      status: status.trim(),
    };

    const url = editingAdmin
      ? `http://localhost:8080/adminservice/${adminId}`
      : 'http://localhost:8080/adminservice';

    const method = editingAdmin ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(admin),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`HTTP error! Status: ${response.status}, Message: ${text}`);
      }

      // Refresh admin list and reset form
      fetchAdmins();
      setEditingAdmin(null);
      setAdminId('');
      setAdminName('');
      setEmail('');
      setPassword('');
      setPhone('');
      setRole('');
      setStatus('Active');
    } catch (error) {
      console.error('Error saving admin:', error);
      alert('Error saving admin: ' + error.message);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingAdmin ? 'Edit Admin' : 'Add Admin'}</h2>
      <form onSubmit={handleSubmit}>
        {editingAdmin && (
          <input
            type="number"
            value={adminId}
            placeholder="Admin ID"
            disabled
          />
        )}

        <input
          type="text"
          value={adminName}
          onChange={(e) => setAdminName(e.target.value)}
          placeholder="Admin Name"
          required
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={editingAdmin ? 'New Password (optional)' : 'Password'}
          required={!editingAdmin}
        />

        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone Number"
        />

        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role (e.g., Admin / Manager)"
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button type="submit">
          {editingAdmin ? 'Update Admin' : 'Add Admin'}
        </button>
      </form>
    </div>
  );
};

export default AdminForm;
