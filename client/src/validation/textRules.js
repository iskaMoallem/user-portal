// The text arrives here already trimmed: Form removes edge spaces before validating.
function buildTextErrorFinder(fieldLabel, maxLength) {
  const emptyTextMessage = `השדה ${fieldLabel} לא יכול להיות ריק`;
  const textTooLongMessage = `השדה ${fieldLabel} יכול להכיל עד ${maxLength} תווים`;

  return function findTextError(text) {
    if (text === '') {
      return emptyTextMessage;
    }
    if (text.length > maxLength) {
      return textTooLongMessage;
    }
    return '';
  };
}

function buildOptionalTextErrorFinder(fieldLabel, maxLength) {
  const findTextError = buildTextErrorFinder(fieldLabel, maxLength);

  return function findOptionalTextError(text) {
    if (text === '') {
      return '';
    }
    return findTextError(text);
  };
}

export { buildTextErrorFinder, buildOptionalTextErrorFinder };
