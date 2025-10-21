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
  const counts = await entityCountService.getCountsForEntity('university', uni._id);
  const countsMap = {};
  counts.forEach(c => { countsMap[c.count_type] = c.value; });
  const uniObj = uni.toObject();
  uniObj.counts = countsMap;
  return uniObj;
};

exports.updateUniversity = async (id, data) => {
  return await University.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteUniversity = async (id) => {
  return await University.findByIdAndDelete(id);
};