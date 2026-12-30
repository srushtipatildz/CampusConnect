
import Examination from "../models/Examination.js";

// CREATE EXAMINATION - Teacher/Admin
export const createExamination = async (req, res) => {
    try {
        const {
            exam_name,
            exam_type,
            course,
            mca_year,
            academic_year,
            semester,
            subject,
            exam_date,
            start_time,
            end_time,
            document_path
        } = req.body;

        if (
            !exam_name || !exam_type || !course ||
            !mca_year || !academic_year || !semester ||
            !subject || !exam_date || !start_time || !end_time
        ) {
            return res.status(400).json({
                message: "Please provide all required examination details"
            });
        }

        const examination = await Examination.create({
            exam_name,
            exam_type,
            course,
            mca_year,
            academic_year,
            semester,
            subject,
            exam_date,
            start_time,
            end_time,
            document_path,
            uploaded_by: req.user.userId
        });

        res.status(201).json({
            message: "Examination created successfully",
            examination
        });

    } catch (error) {
        console.log("Create Examination Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};


// GET ALL EXAMINATIONS
export const getAllExaminations = async (req, res) => {
    try {
        const examinations = await Examination.find()
            .populate("uploaded_by", "name email role")
            .sort({ exam_date: 1 });

        res.status(200).json({
            count: examinations.length,
            examinations
        });

    } catch (error) {
        console.log("Get Examinations Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};


// GET EXAMINATION BY ID
export const getExaminationById = async (req, res) => {
    try {
        const examination = await Examination.findById(req.params.id)
            .populate("uploaded_by", "name email role");

        if (!examination) {
            return res.status(404).json({
                message: "Examination not found"
            });
        }

        res.status(200).json({ examination });

    } catch (error) {
        console.log("Get Examination Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};


// UPDATE EXAMINATION - Teacher/Admin
export const updateExamination = async (req, res) => {
    try {
        const {
            exam_name,
            exam_type,
            course,
            mca_year,
            academic_year,
            semester,
            subject,
            exam_date,
            start_time,
            end_time,
            document_path
        } = req.body;

        if (
            !exam_name || !exam_type || !course ||
            !mca_year || !academic_year || !semester ||
            !subject || !exam_date || !start_time || !end_time
        ) {
            return res.status(400).json({
                message: "Please provide all required examination details"
            });
        }

        const examination = await Examination.findById(req.params.id);

        if (!examination) {
            return res.status(404).json({
                message: "Examination not found"
            });
        }

        // Check ownership
        /*modified 30/12/26*/
        if (
             examination.uploaded_by.toString() !== req.user.userId &&
             req.user.role !== "Admin"
            )
            {
                return res.status(403).json({
                    message: "You can only manage your own examinations."
                });
            }


        examination.exam_name = exam_name;
        examination.exam_type = exam_type;
        examination.course = course;
        examination.mca_year = mca_year;
        examination.academic_year = academic_year;
        examination.semester = semester;
        examination.subject = subject;
        examination.exam_date = exam_date;
        examination.start_time = start_time;
        examination.end_time = end_time;
        examination.document_path = document_path;

        await examination.save();

        res.status(200).json({
            message: "Examination updated successfully",
            examination
        });

    } catch (error) {
        console.log("Update Examination Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};


// DELETE EXAMINATION - Teacher/Admin
export const deleteExamination = async (req, res) => {
    try {
        const examination = await Examination.findById(req.params.id);

        if (!examination) {
            return res.status(404).json({
                message: "Examination not found"
            });
        }
// Check ownership
/*modified 30/12/26*/
        if (
            examination.uploaded_by.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You can only manage your own examinations."
            });
        }

        await examination.deleteOne();

        res.status(200).json({
            message: "Examination deleted successfully"
        });

    } catch (error) {
        console.log("Delete Examination Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};
