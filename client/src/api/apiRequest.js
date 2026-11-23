const SERVER_URL = 'http://localhost:3001';
const SERVER_UNAVAILABLE_MESSAGE = 'לא ניתן להתחבר לשרת. בדקו שהשרת פועל ונסו שוב.';
const REQUEST_FAILED_MESSAGE = 'הפעולה נכשלה. נסו שוב.';

function buildRequestOptions(method, body) {
  const requestOptions = { method };
  if (body !== undefined) {
    requestOptions.headers = { 'Content-Type': 'application/json' };
    requestOptions.body = JSON.stringify(body);
  }
  return requestOptions;
}

async function sendToServer(path, requestOptions) {
  try {
    return await fetch(`${SERVER_URL}${path}`, requestOptions);
  } catch {
    throw new Error(SERVER_UNAVAILABLE_MESSAGE);
  }
}

async function apiRequest(method, path, body) {
  const response = await sendToServer(path, buildRequestOptions(method, body));
  if (!response.ok) {
    throw new Error(REQUEST_FAILED_MESSAGE);
  }
  return response.json();
}

export default apiRequest;
