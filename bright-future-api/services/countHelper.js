const entityCountService = require("./entityCountService");

exports.mapCounts = (countsArray) => {
  const map = {};
  countsArray.forEach(c => { map[c.count_type] = c.value; });
  return map;
};

/**
 * Attach counts to a Mongoose document or plain object.
 * doc: Mongoose document (will be converted to object)
 * entityType: 'course'|'department'|'university' etc.
 * options: { includeRelated: { field: 'department', loader: async id => {...} } }
 */
exports.attachCounts = async (doc, entityType, options = {}) => {
  if (!doc) return null;
  const counts = await entityCountService.getCountsForEntity(entityType, doc._id);
  const countsMap = exports.mapCounts(counts);
  const obj = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  obj.counts = countsMap;

  if (options.includeRelated && options.includeRelated.field) {
    const { field, loader } = options.includeRelated;
    if (obj[field] && loader) {
      obj[field] = await loader(obj[field]);
    }
  }

  return obj;
};
