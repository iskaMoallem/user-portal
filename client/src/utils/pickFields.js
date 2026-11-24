function keepFieldsWhere(fields, shouldKeepField) {
  return Object.fromEntries(
    Object.entries(fields).filter(([fieldName, fieldValue]) => shouldKeepField(fieldName, fieldValue)),
  );
}

function pickFields(fields, allowedFieldNames) {
  return keepFieldsWhere(fields, (fieldName) => allowedFieldNames.includes(fieldName));
}

function pickChangedFields(originalItem, fields) {
  return keepFieldsWhere(fields, (fieldName, fieldValue) => originalItem[fieldName] !== fieldValue);
}

export { pickFields, pickChangedFields };
