import { getAllUsers, getUserById as findUserById,} from "../models/userModel.js";

    export const getUsers = async (req, res) => {
    try {
        const users = await getAllUsers();

        res.status(200).json({
        success: true,
        message: "Users berhasil diambil",
        data: users,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
        success: false,
        message: "Gagal mengambil data users",
        });
    }
    };

    export const getUserById = async (req, res) => {
    try {
        const idUser = Number(req.params.id);

        if (!Number.isInteger(idUser) || idUser <= 0) {
        return res.status(400).json({
            success: false,
            message: "ID user tidak valid",
        });
        }

        const user = await findUserById(idUser);

        if (!user) {
        return res.status(404).json({
            success: false,
            message: "User tidak ditemukan",
        });
        }

        res.status(200).json({
        success: true,
        message: "User berhasil ditemukan",
        data: user,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
        success: false,
        message: "Gagal mengambil user",
        });
    }
    };