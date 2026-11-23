import apiRequest from './apiRequest';

function escapeSpecialCharacters(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildExactMatchPattern(text) {
  return `^${escapeSpecialCharacters(text)}$`;
}

async function fetchUserByUsername(username) {
  const usernamePattern = encodeURIComponent(buildExactMatchPattern(username));
  const matchingUsers = await apiRequest('GET', `/users?username_like=${usernamePattern}`);
  return matchingUsers[0];
}

async function checkUsernameExists(username) {
  const user = await fetchUserByUsername(username);
  return user !== undefined;
}

function createUser(newUser) {
  return apiRequest('POST', '/users', newUser);
}

export { fetchUserByUsername, checkUsernameExists, createUser };
