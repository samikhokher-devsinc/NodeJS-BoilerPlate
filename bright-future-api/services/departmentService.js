const Department = require("../models/Department");
const entityCountService = require("./entityCountService");

exports.createDepartment = async (data) => {
  const department = new Department(data);
  const saved = await department.save();
  if (saved.university_id) {
    await entityCountService.increment('Department', 'university', saved.university_id, 1);
  }
  return saved;
};

exports.getDepartments = async () => {
  return await Department.find();
};

exports.getDepartmentById = async (id) => {
  const dept = await Department.findById(id);
  if (!dept) return null;
  const countHelper = require('./countHelper');
  return await countHelper.attachCounts(dept, 'department');
};

exports.deleteDepartment = async (id) => {
  const removed = await Department.findByIdAndDelete(id);
  if (removed && removed.university_id) {
    await entityCountService.decrement('Department', 'university', removed.university_id, 1);
  }
  return removed !== null;
};