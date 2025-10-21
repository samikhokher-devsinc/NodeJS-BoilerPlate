const Count = require("../models/Count");

/**
 * Increment a named count for an entity (upsert).
 * countType: e.g. 'Registered student', 'Department', 'courses', etc.
 * entityType: 'university'|'department'|'category'|'student'|'course'
 * entityId: mongoose ObjectId
 */
exports.increment = async (countType, entityType, entityId, by = 1) => {
  const filter = { count_type: countType, entity_type: entityType, entity_id: entityId };
  const update = { $inc: { value: by } };
  const opts = { upsert: true, new: true, setDefaultsOnInsert: true };
  return await Count.findOneAndUpdate(filter, update, opts);
};

exports.decrement = async (countType, entityType, entityId, by = 1) => {
  const filter = { count_type: countType, entity_type: entityType, entity_id: entityId };
  const update = { $inc: { value: -Math.abs(by) } };
  const opts = { new: true };
  return await Count.findOneAndUpdate(filter, update, opts);
};

exports.itgetCountsForEntity = async (entityType, entityId) => {
  return await Count.find({ entity_type: entityType, entity_id: entityId });
};

exports.createEntityCount = async (data) => {
  const c = new Count(data);
  return await c.save();
};

exports.getEntityCounts = async () => {
  return await Count.find();
};

exports.getEntityCountById = async (id) => {
  return await Count.findById(id);
};

exports.deleteEntityCount = async (id) => {
  const r = await Count.findByIdAndDelete(id);
  return r !== null;
};
