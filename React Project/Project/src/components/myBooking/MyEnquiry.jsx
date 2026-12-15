
import React, { useEffect, useState } from 'react';
import '../../css/style.css';
import { getEnquiries, getEnquiriesById, updateEnqury } from '../../api/agentApi';

export default function MyEnquiry() {
  const [enquiry, setEnquiry] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editAction, setEditAction] = useState('');
  const [saving, setSaving] = useState(false);
  const role = localStorage.getItem("role")
  const id = localStorage.getItem("userID")
  const loadEnquiries = async () => {
    try {
      let data
      if (role !== "customer")
        data = await getEnquiries();
      else {
        data = await getEnquiriesById(id);
      }
      setEnquiry(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, []);

  const handleEdit = (e) => {
    setEditingId(e.id);
    setEditAction(e.action || '');
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditAction('');
  };

  const handleSave = async (id) => {
    if (!editAction.trim()) {
      alert('Action cannot be empty');
      return;
    }

    try {
      setSaving(true);
      const data = await updateEnqury(id, { "action": editAction })
      console.log(data)
      setEditingId(null);
      loadEnquiries()

    } catch (error) {
      console.log(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <p className="h3">Enquiries</p>

      <div>
        <table className="consultantTable">
          <thead>
            <tr>
              <th>No</th>
              <th>Subject</th>
              {role !== 'customer' && (<>
                <th>User</th>
                <th>Email</th>
                <th>Phone</th></>
              )}
              <th>Related To</th>
              <th>Message</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {enquiry.map((e, i) => (
              <tr key={e.id}>
                <td>{i + 1}</td>
                <td>{e.subject}</td>
                {role !== 'customer' && (<>
                  <td>{e.name}</td>
                  <td className='normalText'><a href={`mailto:${e.email}`} >{e.email}</a></td>
                  <td><a href={`tel:${e.phone}`}>{e.phone}</a></td>
                </>
                )}
                <td>{e.package_name}</td>
                <td>{e.message}</td>
                <td>
                  {editingId === e.id ? (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      <textarea style={{ resize: 'none' }}
                        type="text"
                        value={editAction}                        
                        onChange={(event) =>
                          setEditAction(event.target.value)
                        }
                        autoFocus
                      ></textarea>

                      <button
                        type="button"
                        onClick={() => handleSave(e.id)}
                        disabled={saving}
                        title="Save"
                      >
                        ✓
                      </button>

                      <button
                        type="button"
                        onClick={handleCancel}
                        title="Cancel"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <textarea
                      onClick={() => handleEdit(e)}
                      style={{
                        cursor: 'pointer',
                        borderBottom: '1px dashed gray',
                        fontSize: '12px',
                        border: 'none',
                        background: 'none',
                        resize: 'none'
                      }}
                      title="Click to edit"
                      value={e.action}
                      disabled= {role === 'customer'}
                    >

                    </textarea>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
