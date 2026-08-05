const courseService = require("../services/courseService");
const Course = require("../models/Course");
// Create Course
const createCourse = async (req, res) => {
  try {
    const course = await courseService.createCourse(req.body);

    res.status(201).json({
      message: "Course created successfully",
      data: course,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// Get All Courses
const getCourses = async (req, res) => {
  try {
    const { search, minPrice, maxPrice, sort, page, limit } = req.query;

    let filter = {};

    // Search
    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    // Price filter
    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) {
        filter.price.$gte = Number(minPrice);
      }

      if (maxPrice) {
        filter.price.$lte = Number(maxPrice);
      }
    }

    // Create query
    let coursesQuery = courseService.getCourses(filter);

    // Sorting
    if (sort) {
      coursesQuery = coursesQuery.sort(sort);
    }

    // Pagination
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;

    const skip = (pageNumber - 1) * limitNumber;

    coursesQuery = coursesQuery.skip(skip).limit(limitNumber);

    // Execute query
    const courses = await coursesQuery;

    const totalCourses = await Course.countDocuments(filter);

    res.status(200).json({
      totalCourses,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalCourses / limitNumber),
      limit: limitNumber,
      data: courses,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Course By ID
const getCourseById = async (req, res) => {
  try {
    const course = await courseService.getCourseById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Course
const updateCourse = async (req, res) => {
  try {
    const course = await courseService.updateCourse(req.params.id, req.body);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    res.status(200).json({
      message: "Course updated successfully",
      data: course,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// Delete Course
const deleteCourse = async (req, res) => {
  try {
    const course = await courseService.deleteCourse(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    res.status(200).json({
      message: "Course deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
};
