const Student = require("../models/Student");
const entityCountService = require("./entityCountService");

exports.createStudent = async (studentData) => {
  const student = new Student(studentData);
  const saved = await student.save();

  if (saved.university_id) {
    await entityCountService.increment('Registered student', 'university', saved.university_id, 1);
  }
  if (saved.department_id) {
    await entityCountService.increment('Registered student', 'department', saved.department_id, 1);
    const dept = saved.department_id;
  }

  return saved;
};

exports.getStudents = async () => {
  return await Student.find();
};

exports.getStudentById = async (id) => {
  return await Student.findById(id);
};

exports.getRecentJoinedStudents = async (limit = 10) => {
  // sort by joining_date or enrollmentDate (fallback to createdAt)
  const sortField = { joining_date: -1 };
  return await Student.find()
    .sort(sortField)
    .limit(limit)
    .populate({ path: 'university_id', select: 'name location establishedYear' })
    .populate({ path: 'courses', select: 'title code mode' });
};

exports.updateStudent = async (id, studentData) => {
  return await Student.findByIdAndUpdate(id, studentData, { new: true });
};

exports.deleteStudent = async (id) => {
  const removed = await Student.findByIdAndDelete(id);
  if (removed) {
    if (removed.university_id) {
      await entityCountService.decrement('Registered student', 'university', removed.university_id, 1);
    }
    if (removed.department_id) {
      await entityCountService.decrement('Registered student', 'department', removed.department_id, 1);
    }
  }
  return removed;
};