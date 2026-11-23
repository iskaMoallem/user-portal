import './LoadingMessage.css';

const LOADING_TEXT = 'טוען...';

function LoadingMessage() {
  return <p className="loading-message">{LOADING_TEXT}</p>;
}

export default LoadingMessage;
