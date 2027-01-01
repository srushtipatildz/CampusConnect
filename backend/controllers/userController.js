
import User from "../models/User.js";

// GET ALL STUDENTS AND TEACHERS
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({
            role: { $in: ["Student", "Teacher"] }
        })
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Users fetched successfully",
            users
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// DELETE A STUDENT OR TEACHER
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        // Prevent Admin from deleting their own account
        if (String(req.user.userId) === String(id)) {
            return res.status(400).json({
                message: "You cannot delete your own account"
            });
        }

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Admin accounts cannot be deleted through this module
        if (user.role === "Admin") {
            return res.status(403).json({
                message: "Admin accounts cannot be deleted here"
            });
        }

        await User.findByIdAndDelete(id);

        return res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
