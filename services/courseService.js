const Course = require("../models/Course");


// Create Course
const createCourse = async (courseData) => {
  return await Course.create(courseData);
};


// Get All Courses
const getCourses = async (query) => {
  return await Course.find(query);
};


// Get Course By ID
const getCourseById = async (id) => {
  return await Course.findById(id);
};


// Update Course
const updateCourse = async (id, data) => {
  return await Course.findByIdAndUpdate(id, data, {
    new: true
  });
};


// Delete Course
const deleteCourse = async (id) => {
  return await Course.findByIdAndDelete(id);
};


module.exports = {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse
};