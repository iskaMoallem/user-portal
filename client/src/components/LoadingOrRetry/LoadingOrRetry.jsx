import LoadingMessage from '../LoadingMessage/LoadingMessage';
import RetryButton from '../RetryButton/RetryButton';

function LoadingOrRetry({ isLoading, hasLoadingFailed, onRetry, children }) {
  if (isLoading) {
    return <LoadingMessage />;
  }
  if (hasLoadingFailed) {
    return <RetryButton onRetry={onRetry} />;
  }
  return children;
}

export default LoadingOrRetry;
