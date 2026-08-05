const Course = require("../models/Course");


// Create Course
const createCourse = async (courseData) => {
  return await Course.create(courseData);
};


// Get All Courses
const getCourses = (filter) => {
  return Course.find(filter).populate(
    "instructor",
    "name email role"
  );
};

//6a72edaa701c3fdda0a96a19 ahmed 
//6a72ed9f701c3fdda0a96a18 amir2
//6a72e7010371e7829a467ff2 amir1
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