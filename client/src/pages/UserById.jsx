import { useEffect, useState } from "react";
import { getUserById } from "../services/userService";

function UserById() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getUserById(1)
        .then((result) => {
            console.log("Data user:", result);
            setUser(result.data);
        })
        .catch((err) => {
            console.error(err);
            setError(err.message);
        })
        .finally(() => {
            setLoading(false);
        });
    }, []);

    return (
        <div>
        <h1>GET User By ID</h1>

        {loading && <p>Loading data...</p>}
        {error && <p>Error: {error}</p>}

        {user && (
            <table border="1" cellPadding="8">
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
                <tr>
                <td>{user.idUser}</td>
                <td>{user.nama}</td>
                <td>{user.email}</td>
                <td>{user.alamat}</td>
                <td>{user.noHp}</td>
                </tr>
            </tbody>
            </table>
        )}
        </div>
    );
}

    export default UserById;