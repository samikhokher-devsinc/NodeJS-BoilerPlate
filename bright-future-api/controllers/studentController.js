const studentService = require("../services/studentService");
const validationService = require("../services/validationService");
const responseService = require("../services/responseService");

exports.createStudent = async (req, res, next) => {
  const { isValid, errors } = validationService.validateStudent(req.body);
  if (!isValid) return responseService.error(res, errors.join(", "), 422);
  try {
    const student = await studentService.createStudent(req.body);
    return responseService.success(res, student, 201);
  } catch (err) {
    next(err);
  }
};

exports.getStudents = async (req, res, next) => {
  try {
    const students = await studentService.getStudents();
    return responseService.success(res, students);
  } catch (err) {
    next(err);
  }
};

exports.getStudentById = async (req, res, next) => {
  try {
    const student = await studentService.getStudentById(req.params.id);
    if (!student) return responseService.error(res, "Student not found", 404);
    return responseService.success(res, student);
  } catch (err) {
    next(err);
  }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    const deleted = await studentService.deleteStudent(req.params.id);
    if (!deleted) return responseService.error(res, "Student not found", 404);
    return responseService.success(res, { message: "Student deleted" });
  } catch (err) {
    next(err);
  }
};

exports.getRecentJoinedStudents = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 10;
    const students = await studentService.getRecentJoinedStudents(limit);

    // Map course status fallback
    const transformed = students.map(s => {
      const courses = (s.courses || []).map(c => ({
        _id: c._id,
        title: c.title,
        code: c.code,
        mode: c.mode,
        status: c.status || 'unknown'
      }));

      return {
        _id: s._id,
        fullName: s.getFullName ? s.getFullName() : `${s.firstName} ${s.lastName}`,
        email: s.email,
        joining_date: s.joining_date || s.enrollmentDate || s.enrollment_date,
        university: s.university_id ? {
          _id: s.university_id._id,
          name: s.university_id.name,
          location: s.university_id.location
        } : null,
        courses,
      };
    });

    return responseService.success(res, transformed);
  } catch (err) {
    next(err);
  }
};