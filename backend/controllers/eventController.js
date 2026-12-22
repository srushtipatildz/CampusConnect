
import Event from "../models/Event.js";

// Create Event
export const createEvent = async (req, res) => {
    try {
        const {
            event_name,
            event_type,
            description,
            event_date,
            venue,
            capacity,
            registration_deadline,
            registration_link,
            target_academic_year,
            registration_status
        } = req.body;

        // Check required fields
        if (
            !event_name ||
            !event_type ||
            !description ||
            !event_date ||
            !venue ||
            !capacity ||
            !target_academic_year ||
            !registration_status
        ) {
            return res.status(400).json({
                message: "Please provide all required event details"
            });
        }

        // Validate event date
        const eventDate = new Date(event_date);

        if (isNaN(eventDate.getTime())) {
            return res.status(400).json({
                message: "Please provide a valid event date"
            });
        }

        // Validate capacity
        if (!Number.isInteger(Number(capacity)) || Number(capacity) <= 0) {
            return res.status(400).json({
                message: "Capacity must be a positive number"
            });
        }

        // Validate registration deadline
        let deadline;

        if (registration_deadline) {
            deadline = new Date(registration_deadline);

            if (
                isNaN(deadline.getTime()) ||
                deadline > eventDate
            ) {
                return res.status(400).json({
                    message: "Registration deadline cannot be later than event date"
                });
            }
        }

        const event = await Event.create({
            event_name,
            event_type,
            description,
            event_date: eventDate,
            venue,
            capacity: Number(capacity),
            registration_deadline: deadline,
            registration_link,
            target_academic_year,
            registration_status,
            uploaded_by: req.user.userId
        });

        return res.status(201).json({
            message: "Event created successfully",
            event
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Get All Events with Filters
export const getAllEvents = async (req, res) => {
    try {
        const {
            event_type,
            target_academic_year,
            registration_status
        } = req.query;

        const filter = {};

        if (event_type) {
            filter.event_type = event_type;
        }

        if (target_academic_year) {
            filter.target_academic_year = target_academic_year;
        }

        if (registration_status) {
            filter.registration_status = registration_status;
        }

        const events = await Event.find(filter)
            .populate("uploaded_by", "name role")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Events fetched successfully",
            count: events.length,
            events
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Update Event
export const updateEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        // Only uploader or Admin can update
        if (
            event.uploaded_by.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to update this event"
            });
        }

        const {
            event_name,
            event_type,
            description,
            event_date,
            venue,
            capacity,
            registration_deadline,
            registration_link,
            target_academic_year,
            registration_status
        } = req.body;

        // Update only provided fields
        if (event_name !== undefined) event.event_name = event_name;
        if (event_type !== undefined) event.event_type = event_type;
        if (description !== undefined) event.description = description;
        if (venue !== undefined) event.venue = venue;
        if (registration_link !== undefined) event.registration_link = registration_link;
        if (target_academic_year !== undefined) event.target_academic_year = target_academic_year;
        if (registration_status !== undefined) event.registration_status = registration_status;

        if (capacity !== undefined) {
            if (!Number.isInteger(Number(capacity)) || Number(capacity) <= 0) {
                return res.status(400).json({
                    message: "Capacity must be a positive number"
                });
            }

            event.capacity = Number(capacity);
        }

        // Validate updated event date
        if (event_date !== undefined) {
            const newEventDate = new Date(event_date);

            if (isNaN(newEventDate.getTime())) {
                return res.status(400).json({
                    message: "Please provide a valid event date"
                });
            }

            event.event_date = newEventDate;
        }

        // Update registration deadline
        if (registration_deadline !== undefined) {
            if (registration_deadline === null || registration_deadline === "") {
                event.registration_deadline = undefined;
            } else {
                const deadline = new Date(registration_deadline);

                if (isNaN(deadline.getTime())) {
                    return res.status(400).json({
                        message: "Please provide a valid registration deadline"
                    });
                }

                event.registration_deadline = deadline;
            }
        }

        // Validate deadline against final event date
        if (
            event.registration_deadline &&
            event.registration_deadline > event.event_date
        ) {
            return res.status(400).json({
                message: "Registration deadline cannot be later than event date"
            });
        }

        await event.save();

        return res.status(200).json({
            message: "Event updated successfully",
            event
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Delete Event
export const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        // Only uploader or Admin can delete
        if (
            event.uploaded_by.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to delete this event"
            });
        }

        await Event.findByIdAndDelete(req.params.id);

        console.log("Event Deleted:", event.event_name);

        return res.status(200).json({
            message: "Event deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
