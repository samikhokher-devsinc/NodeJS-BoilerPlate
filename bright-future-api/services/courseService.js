const Course = require("../models/Course");
const entityCountService = require("./entityCountService");

exports.createCourse = async (courseData) => {
  const course = new Course(courseData);
  const saved = await course.save();

  if (saved.department) {
    await entityCountService.increment('courses', 'department', saved.department, 1);
  }
  // if (saved.instructor_id && saved.department) {
  //   await entityCountService.increment('Instructors', 'department', saved.department, 1);
  // }

  return saved;
};

exports.getCourses = async () => {
  return await Course.find();
};

exports.getCourseById = async (id) => {
  const course = await Course.findById(id);
  if (!course) return null;

  const countHelper = require('./countHelper');
  const courseObj = await countHelper.attachCounts(course, 'course', {
    includeRelated: {
      field: 'department',
      loader: async (id) => {
        const departmentService = require('./departmentService');
        return await departmentService.getDepartmentById(id);
      }
    }
  });

  return courseObj;
};

exports.deleteCourse = async (id) => {
  const removed = await Course.findByIdAndDelete(id);
  if (removed) {
    if (removed.department) {
      await entityCountService.decrement('courses', 'department', removed.department, 1);
    }
    if (removed.instructor_id && removed.department) {
      await entityCountService.decrement('Instructors', 'department', removed.department, 1);
    }
  }
  return removed !== null;
};