const University = require("../models/University");
const entityCountService = require("./entityCountService");

exports.createUniversity = async (data) => {
  const university = new University(data);
  return await university.save();
};

exports.getUniversities = async () => {
  return await University.find();
};

exports.getUniversityById = async (id) => {
  const uni = await University.findById(id);
  if (!uni) return null;
    const countHelper = require('./countHelper');
    return await countHelper.attachCounts(uni, 'university');
};

exports.updateUniversity = async (id, data) => {
  return await University.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteUniversity = async (id) => {
  return await University.findByIdAndDelete(id);
};