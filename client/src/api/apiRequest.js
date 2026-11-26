import { findConnectionErrorMessage, findStatusErrorMessage } from './serverErrorMessages';

const SERVER_URL = 'http://localhost:3001';
const REQUEST_TIMEOUT_MS = 10000;

function buildRequestOptions(method, body) {
  const requestOptions = { method, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) };
  if (body !== undefined) {
    requestOptions.headers = { 'Content-Type': 'application/json' };
    requestOptions.body = JSON.stringify(body);
  }
  return requestOptions;
}

async function sendToServer(path, requestOptions) {
  try {
    return await fetch(`${SERVER_URL}${path}`, requestOptions);
  } catch (error) {
    throw new Error(findConnectionErrorMessage(error));
  }
}

async function apiRequest(method, path, body) {
  const response = await sendToServer(path, buildRequestOptions(method, body));
  if (!response.ok) {
    throw new Error(findStatusErrorMessage(response.status));
  }
  return response.json();
}

export default apiRequest;
