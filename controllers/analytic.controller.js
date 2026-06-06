import enrollModel from "../models/enrollment.model.js";

export const getTotalEnrollments = async (req, res) => {
    try {
        const result = await enrollModel.aggregate([
            {
                $group: {
                    _id: null,
                    totalEnrollment: {
                        $sum: 1
                    }
                }
            }
        ])
        res.status(200).json(result)
    } catch (error) {
        res.status(500).json({message: "Failed to fetch tatal enrollment"});
    }
}