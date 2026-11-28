import './LoadingOrRetry.css';

const LOADING_TEXT = 'טוען...';
const RETRY_TEXT = 'נסו שוב';

function LoadingOrRetry({ isLoading, hasLoadingFailed, onRetry, children }) {
  if (isLoading) {
    return <p className="loading-or-retry-message">
      {LOADING_TEXT}
    </p>;
  }
  if (hasLoadingFailed) {
    return (
      <button
        type="button" className="button-small button-outline" onClick={onRetry}
      >
        {RETRY_TEXT}
      </button>
    );
  }
  return children;
}

export default LoadingOrRetry;
