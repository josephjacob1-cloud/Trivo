import { useEffect, useState } from "react";
import { getAllUsers, getAllConsultants, getAllRestrictedUsers, getAllCustomers, updateUserStatus } from "../../api/authAPI";

export default function Users({ user }) {
    const [ulist, setUlist] = useState([]);
    const handleStatusChange = async (user) => {
        const newStatus = !user.active;

        try {
            await updateUserStatus(user.id, newStatus);

            // Update the UI after successful database update
            setUlist(prev =>
                prev.map(item =>
                    item.id === user.id
                        ? { ...item, active: newStatus }
                        : item
                )
            );

        } catch (error) {
            console.error("Failed to update user status:", error);
            alert("Unable to update user status");
        }
    };
    const loadUserList = async () => {
        let data = [];
        console.log(user, (user == "allusers"))
        try {
            if (user == "allusers") {
                data = await getAllUsers()
            } else if (user == "customer") {
                data = await getAllCustomers()
            } else if (user == "consultant") {
                data = await getAllConsultants()
            } else if (user == "restricteduser") {
                data = await getAllRestrictedUsers()
            }
            setUlist(data)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        loadUserList()
    }, [user])
    return (
        <>
            <h1>{user}</h1>
            <div>
                <table width="100%">
                    <tr>
                        <td>No</td>
                        <td>Name</td>
                        <td>Role</td>
                        <td>Email</td>
                        <td>Phone</td>
                        <td>DOB</td>
                        <td>Address</td>
                        <td>Status</td>
                    </tr>
                    {
                        ulist.map((user, i) => (
                            <tr key={user.id}>
                                <td>{i + 1}</td>
                                <td>{user.name}</td>
                                <td>{user.role}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                                <td>{user.dob}</td>
                                <td>{user.address}</td>
                                <td>
                                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                        <label className="switch">
                                            <input
                                                type="checkbox"
                                                checked={user.active}
                                                onChange={() => handleStatusChange(user)}
                                            />
                                            <span className="slider"></span>
                                        </label>

                                        <span>{user.active ? "Active" : "Inactive"}</span>
                                    </div>
                                </td>

                            </tr>
                        ))
                    }
                </table>
            </div>
        </>
    );
}