function buildTextErrorFinder(fieldLabel, maxLength) {
  const emptyTextMessage = `השדה ${fieldLabel} לא יכול להיות ריק`;
  const textHasEdgeSpacesMessage = `השדה ${fieldLabel} לא יכול להתחיל או להסתיים ברווח`;
  const textTooLongMessage = `השדה ${fieldLabel} יכול להכיל עד ${maxLength} תווים`;

  return function findTextError(text) {
    if (text.trim() === '') {
      return emptyTextMessage;
    }
    if (text !== text.trim()) {
      return textHasEdgeSpacesMessage;
    }
    if (text.length > maxLength) {
      return textTooLongMessage;
    }
    return '';
  };
}

export { buildTextErrorFinder };
