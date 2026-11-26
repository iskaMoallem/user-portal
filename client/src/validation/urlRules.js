const WEB_ADDRESS_PREFIXES = ['http://', 'https://'];

function hasWebAddressPrefix(text) {
  return WEB_ADDRESS_PREFIXES.some((prefix) => text.startsWith(prefix));
}

function hasInnerSpaces(text) {
  return /\s/.test(text);
}

function buildUrlErrorFinder(fieldLabel) {
  const emptyUrlMessage = `השדה ${fieldLabel} לא יכול להיות ריק`;
  const urlHasSpacesMessage = `השדה ${fieldLabel} לא יכול להכיל רווחים`;
  const urlPrefixMessage = `השדה ${fieldLabel} חייב להתחיל ב-http:// או ב-https://`;

  return function findUrlError(text) {
    if (text === '') {
      return emptyUrlMessage;
    }
    if (hasInnerSpaces(text)) {
      return urlHasSpacesMessage;
    }
    if (!hasWebAddressPrefix(text)) {
      return urlPrefixMessage;
    }
    return '';
  };
}

export { buildUrlErrorFinder };
