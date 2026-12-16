
import { useEffect, useMemo, useState } from "react";
import {
  getAllUsers,
  getAllConsultants,
  getAllRestrictedUsers,
  getAllCustomers,
  updateUserStatus,
} from "../../api/authAPI";

export default function Users({ user }) {
  const [ulist, setUlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [updatingIds, setUpdatingIds] = useState([]);
  const [statusError, setStatusError] = useState("");

  const pageTitles = {
    allusers: "All Users",
    customer: "Customers",
    consultant: "Consultants",
    restricteduser: "Restricted Users",
  };

  const pageTitle = pageTitles[user] || "Users";

  const loadUserList = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      let data = [];

      if (user === "allusers") {
        data = await getAllUsers();
      } else if (user === "customer") {
        data = await getAllCustomers();
      } else if (user === "consultant") {
        data = await getAllConsultants();
      } else if (user === "restricteduser") {
        data = await getAllRestrictedUsers();
      }

      setUlist(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load users:", error);
      setErrorMessage("Unable to load users. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (selectedUser) => {
    const newStatus = !selectedUser.active;

    setUpdatingIds((prev) => [...prev, selectedUser.id]);
    setStatusError("");

    try {
      await updateUserStatus(selectedUser.id, newStatus);

      setUlist((prev) =>
        prev.map((item) =>
          item.id === selectedUser.id
            ? { ...item, active: newStatus }
            : item
        )
      );
    } catch (error) {
      console.error("Failed to update user status:", error);
      setStatusError(
        `Unable to update the status of ${selectedUser.name}. Please try again.`
      );
    } finally {
      setUpdatingIds((prev) =>
        prev.filter((id) => id !== selectedUser.id)
      );
    }
  };

  useEffect(() => {
    loadUserList();
  }, [user]);

  const filteredUsers = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    if (!keyword) return ulist;

    return ulist.filter((item) =>
      [
        item.name,
        item.email,
        item.phone,
        item.role,
        item.address,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword))
    );
  }, [ulist, searchTerm]);

  const activeCount = ulist.filter((item) => item.active).length;
  const inactiveCount = ulist.length - activeCount;

  return (
    <section className="trv-users">

      {/* Page heading and summary */}
      <div className="trv-users-heading">
        <div>
          <h2>{pageTitle}</h2>
          <p>View and manage registered user accounts.</p>
        </div>

        <div className="trv-users-total">
          <span>Total Users</span>
          <strong>{ulist.length}</strong>
        </div>
      </div>

      {/* Summary */}
      <div className="trv-users-summary">
        <div className="trv-users-summary-item">
          <span className="trv-users-summary-dot active-dot"></span>
          <div>
            <strong>{activeCount}</strong>
            <span>Active</span>
          </div>
        </div>

        <div className="trv-users-summary-item">
          <span className="trv-users-summary-dot inactive-dot"></span>
          <div>
            <strong>{inactiveCount}</strong>
            <span>Inactive</span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="trv-users-toolbar">
        <div className="trv-users-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search by name, email, phone or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <span className="trv-users-result-count">
          {filteredUsers.length} {filteredUsers.length === 1 ? "user" : "users"}
        </span>
      </div>

      {statusError && (
        <div className="trv-users-error" role="alert">
          {statusError}
        </div>
      )}

      {/* User table */}
      <div className="trv-users-table-container">
        {isLoading ? (
          <div className="trv-users-state">
            <div className="trv-users-spinner"></div>
            <p>Loading users...</p>
          </div>
        ) : errorMessage ? (
          <div className="trv-users-state">
            <p>{errorMessage}</p>
            <button
              type="button"
              className="trv-users-retry"
              onClick={loadUserList}
            >
              Try Again
            </button>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="trv-users-state">
            <div className="trv-users-empty-icon">⌕</div>
            <h3>No users found</h3>
            <p>
              {searchTerm
                ? "Try changing your search keyword."
                : "There are no users available in this section."}
            </p>
          </div>
        ) : (
          <div className="trv-users-table-scroll">
            <table className="trv-users-table">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>User</th>
                  <th>Role</th>
                  <th>Phone</th>
                  <th>Date of Birth</th>
                  <th>Address</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((item, index) => {
                  const isUpdating = updatingIds.includes(item.id);

                  return (
                    <tr key={item.id}>
                      <td className="trv-users-number">
                        {index + 1}
                      </td>

                      <td>
                        <div className="trv-users-identity">
                          <div className="trv-users-avatar">
                            {(item.name || "?").charAt(0).toUpperCase()}
                          </div>

                          <div className="trv-users-user-details">
                            <strong>{item.name || "—"}</strong>
                            <span>{item.email || "—"}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className="trv-users-role">
                          {item.role || "—"}
                        </span>
                      </td>

                      <td>{item.phone || "—"}</td>
                      <td>{item.dob || "—"}</td>
                      <td className="trv-users-address">
                        {item.address || "—"}
                      </td>

                      <td>
                        <div className="trv-users-status-control">
                          <label className="trv-users-switch">
                            <input
                              type="checkbox"
                              checked={Boolean(item.active)}
                              disabled={isUpdating}
                              onChange={() => handleStatusChange(item)}
                              aria-label={`Set ${item.name}'s account ${
                                item.active ? "inactive" : "active"
                              }`}
                            />
                            <span className="trv-users-switch-slider"></span>
                          </label>

                          <span
                            className={`trv-users-status ${
                              item.active ? "is-active" : "is-inactive"
                            }`}
                          >
                            {isUpdating
                              ? "Updating..."
                              : item.active
                              ? "Active"
                              : "Inactive"}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </section>
  );
}
