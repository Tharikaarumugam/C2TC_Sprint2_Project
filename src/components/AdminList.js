import React from 'react';
import './AdminList.css';

const AdminList = ({ admins, fetchAdmins, setEditingAdmin }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/adminservice/${id}`, {
        method: 'DELETE',
      });
      fetchAdmins();
    } catch (error) {
      console.error('Error deleting admin:', error);
    }
  };

  return (
    <div className="admin-list-container">
      <h2>Admin Records</h2>

      {!Array.isArray(admins) ? ( // 👈 safety check added
        <p className="no-data">Invalid data received or no admins found.</p>
      ) : admins.length === 0 ? (
        <p className="no-data">No admins available.</p>
      ) : (
        <div className="admin-grid">
          {admins.map((admin) => (
            <div key={admin.adminId} className="admin-card">
              <div className="admin-details">
                <h3>{admin.adminName}</h3>
                <p><strong>ID:</strong> {admin.adminId}</p>
                <p><strong>Email:</strong> {admin.email}</p>
                <p><strong>Phone:</strong> {admin.phone || 'N/A'}</p>
                <p><strong>Role:</strong> {admin.role || 'N/A'}</p>
                <p><strong>Status:</strong>
                  <span
                    className={
                      admin.status === 'Active'
                        ? 'status-active'
                        : 'status-inactive'
                    }
                  >
                    {admin.status || 'N/A'}
                  </span>
                </p>
              </div>
              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() => setEditingAdmin(admin)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(admin.adminId)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminList;
