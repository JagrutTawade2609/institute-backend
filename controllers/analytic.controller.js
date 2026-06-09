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

export const courseStudentCount = async (
  req,
  res
) => {
  try {

    const result =
      await enrollModel.aggregate([
        {
          $lookup: {
            from: "courses",
            localField: "courseId",
            foreignField: "_id",
            as: "course",
          },
        },

        {
          $unwind: "$course",
        },

        {
          $group: {
            _id: "$course.title",
            totalStudents: {
              $sum: 1,
            },
          },
        },

        {
          $project: {
            _id: 0,
            courseName: "$_id",
            totalStudents: 1,
          },
        },
      ]);

    res.json(result);

  } catch (error) {
    res.status(500).json(error);
  }
};

export const revenuePerCourse = async (
  req,
  res
) => {
  try {

    const result =
      await enrollModel.aggregate([
        {
          $lookup: {
            from: "courses",
            localField: "courseId",
            foreignField: "_id",
            as: "course",
          },
        },

        {
          $unwind: "$course",
        },

        {
          $group: {
            _id: "$course.title",

            revenue: {
              $sum: "$course.fees",
            },
          },
        },

        {
          $project: {
            _id: 0,
            courseName: "$_id",
            revenue: 1,
          },
        },
      ]);

    res.json(result);

  } catch (error) {
    res.status(500).json(error);
  }
};

export const topCourses = async (
  req,
  res
) => {
  try {

    const result =
      await enrollModel.aggregate([
        {
          $lookup: {
            from: "courses",
            localField: "courseId",
            foreignField: "_id",
            as: "course",
          },
        },

        {
          $unwind: "$course",
        },

        {
          $group: {
            _id: "$course.title",

            totalEnrollments: {
              $sum: 1,
            },
          },
        },

        {
          $sort: {
            totalEnrollments: -1,
          },
        },

        {
          $limit: 3,
        },
      ]);

    res.json(result);

  } catch (error) {
    res.status(500).json(error);
  }
};