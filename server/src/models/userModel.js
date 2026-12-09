    import pool from "../config/db.js";

    export const getAllUsers = async () => {
    const result = await pool.query(`
        SELECT
        id_user AS "idUser",
        nama,
        email,
        alamat,
        no_hp AS "noHp"
        FROM users
        ORDER BY id_user ASC
    `);

    return result.rows;
    };

    export const getUserById = async (idUser) => {
    const result = await pool.query(
        `
        SELECT
            id_user AS "idUser",
            nama,
            email,
            alamat,
            no_hp AS "noHp"
        FROM users
        WHERE id_user = $1
        `,
        [idUser]
    );

    return result.rows[0] || null;
    };