const mapToEntity = (entity) => {
  if (entity == null || typeof entity !== 'object') {
    return entity;
  }

  if (entity instanceof Date) {
    return entity;
  }

  if (Array.isArray(entity)) {
    return entity.map(mapToEntity);
  }

  if (entity._bsontype === 'ObjectId') {
    return entity.toHexString();
  }

  const { _id, ...fields } = entity;
  const mappedEntity = Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, mapToEntity(value)]),
  );

  if (_id !== undefined) {
    mappedEntity.id = mapToEntity(_id);
  }

  return mappedEntity;
};

module.exports = mapToEntity;
