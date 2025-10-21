const CourseEnrollment = require("../models/CourseEnrollment");
const Course = require("../models/Course");
const entityCountService = require("./entityCountService");

exports.createEnrollment = async (enrollmentData) => {
  const enroll = new CourseEnrollment(enrollmentData);
  const saved = await enroll.save();

  if (saved.course_id) {
    await entityCountService.increment('enrolled students', 'course', saved.course_id, 1);
    const course = await Course.findById(saved.course_id);
    if (course) {
      if (course.department) await entityCountService.increment('enrolled students', 'department', course.department, 1);
      if (course.university_id) await entityCountService.increment('enrolled students', 'university', course.university_id, 1);
    }
  }

  return saved;
};

exports.deleteEnrollment = async (id) => {
  const removed = await CourseEnrollment.findByIdAndDelete(id);
  if (removed) {
    if (removed.course_id) {
      await entityCountService.decrement('enrolled students', 'course', removed.course_id, 1);
      const course = await Course.findById(removed.course_id);
      if (course) {
        if (course.department) await entityCountService.decrement('enrolled students', 'department', course.department, 1);
        if (course.university_id) await entityCountService.decrement('enrolled students', 'university', course.university_id, 1);
      }
    }
  }
  return removed;
};

exports.getEnrollments = async () => {
  return await CourseEnrollment.find();
};

exports.getEnrollmentById = async (id) => {
  return await CourseEnrollment.findById(id);
};
