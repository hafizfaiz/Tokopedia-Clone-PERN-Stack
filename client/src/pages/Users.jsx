import { useEffect, useState } from "react";
import { getAllUsers } from "../services/userService";

const Users = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
    const fetchUsers = async () => {
        try {
        const response = await getAllUsers();
        setUsers(response.data);
        } catch (error) {
            console.error("Error fetching users:", error);
            setErrorMessage("Gagal mengambil data users");
        } finally {
        setIsLoading(false);
        }
    };

    fetchUsers();
    }, []);

    if (isLoading) return <p>Loading users...</p>;
    if (errorMessage) return <p>{errorMessage}</p>;

    return (
        <>
        <div>
            <h1>Data Users</h1>
    
            <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nama</th>
                    <th>Email</th>
                    <th>Alamat</th>
                    <th>No HP</th>
                </tr>
            </thead>
    
            <tbody>
                {users.map((user) => (
                <tr key={user.idUser}>
                    <td>{user.idUser}</td>
                    <td>{user.nama}</td>
                    <td>{user.email}</td>
                    <td>{user.alamat || "-"}</td>
                    <td>{user.noHp || "-"}</td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
        </>
        )
}

export default Users;