
import React, { useEffect, useState } from "react";

import "../../css/style2.css";
import {
  getEnquiries,
  getEnquiriesById,
  updateEnqury
} from "../../api/agentApi";

export default function MyEnquiry() {
  const [enquiry, setEnquiry] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editAction, setEditAction] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const role = localStorage.getItem("role");
  const id = localStorage.getItem("userID");

  const loadEnquiries = async () => {
    try {
      setLoading(true);
      setError("");

      let data;

      if (role !== "customer") {
        data = await getEnquiries();
      } else {
        data = await getEnquiriesById(id);
      }

      setEnquiry(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Unable to load enquiries:", error);
      setError("Unable to load enquiries. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, [role, id]);

  const handleEdit = (item) => {
    if (role === "customer") return;

    setEditingId(item.id);
    setEditAction(item.action || "");
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditAction("");
  };

  const handleSave = async (enquiryId) => {
    if (!editAction.trim()) {
      alert("Action cannot be empty");
      return;
    }

    try {
      setSaving(true);

      await updateEnqury(enquiryId, {
        action: editAction.trim()
      });

      setEnquiry((previous) =>
        previous.map((item) =>
          item.id === enquiryId
            ? { ...item, action: editAction.trim() }
            : item
        )
      );

      setEditingId(null);
      setEditAction("");
    } catch (error) {
      console.error("Unable to update enquiry:", error);
      alert("Unable to update the enquiry. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="trv-enquiries">

      <div className="trv-enquiries-header">
        <div>
          <span className="trv-enquiries-eyebrow">
            {role === "customer" ? "YOUR MESSAGES" : "CUSTOMER SUPPORT"}
          </span>

          <h2>Enquiries</h2>

          <p>
            {role === "customer"
              ? "View your submitted enquiries and responses."
              : "Review customer enquiries and update the action taken."}
          </p>
        </div>

        {!loading && !error && (
          <div className="trv-enquiries-count">
            <span>{enquiry.length}</span>
            <small>Total Enquiries</small>
          </div>
        )}
      </div>

      {loading ? (
        <div className="trv-enquiries-state">
          <div className="trv-enquiries-spinner"></div>
          <p>Loading enquiries...</p>
        </div>
      ) : error ? (
        <div className="trv-enquiries-state">
          <p>{error}</p>
          <button onClick={loadEnquiries}>Try Again</button>
        </div>
      ) : enquiry.length === 0 ? (
        <div className="trv-enquiries-state">
          <i className="bi bi-inbox"></i>
          <h3>No enquiries found</h3>
          <p>Your enquiries will appear here.</p>
        </div>
      ) : (
        <div className="trv-enquiries-table-wrapper">
          <table className="trv-enquiries-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>Subject</th>

                {role !== "customer" && (
                  <>
                    <th>Customer</th>
                    <th>Email</th>
                    <th>Phone</th>
                  </>
                )}

                <th>Related To</th>
                <th>Message</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {enquiry.map((item, index) => (
                <tr key={item.id}>
                  <td className="trv-enquiries-index">
                    {index + 1}
                  </td>

                  <td className="trv-enquiries-subject">
                    {item.subject || "—"}
                  </td>

                  {role !== "customer" && (
                    <>
                      <td className="trv-enquiries-customer">
                        {item.name || "—"}
                      </td>

                      <td>
                        {item.email ? (
                          <a href={`mailto:${item.email}`}>
                            {item.email}
                          </a>
                        ) : "—"}
                      </td>

                      <td>
                        {item.phone ? (
                          <a href={`tel:${item.phone}`}>
                            {item.phone}
                          </a>
                        ) : "—"}
                      </td>
                    </>
                  )}

                  <td>{item.package_name || "General Enquiry"}</td>

                  <td>
                    <div className="trv-enquiries-message">
                      {item.message || "—"}
                    </div>
                  </td>

                  <td className="trv-enquiries-action-cell">
                    {editingId === item.id ? (
                      <div className="trv-enquiries-editor">
                        <textarea
                          value={editAction}
                          onChange={(event) =>
                            setEditAction(event.target.value)
                          }
                          autoFocus
                          rows={3}
                          disabled={saving}
                          placeholder="Enter action taken..."
                        />

                        <div className="trv-enquiries-editor-buttons">
                          <button
                            type="button"
                            className="trv-enquiries-save"
                            onClick={() => handleSave(item.id)}
                            disabled={saving}
                            title="Save action"
                          >
                            <i className="bi bi-check-lg"></i>
                            {saving ? "Saving..." : "Save"}
                          </button>

                          <button
                            type="button"
                            className="trv-enquiries-cancel"
                            onClick={handleCancel}
                            disabled={saving}
                            title="Cancel editing"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className={`trv-enquiries-action ${
                          role === "customer" ? "readonly" : ""
                        }`}
                        onClick={() => handleEdit(item)}
                        disabled={role === "customer"}
                        title={
                          role === "customer"
                            ? "Action taken"
                            : "Click to update action"
                        }
                      >
                        <span>{item.action || "Add action"}</span>

                        {role !== "customer" && (
                          <i className="bi bi-pencil"></i>
                        )}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
