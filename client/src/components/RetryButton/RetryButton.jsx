const RETRY_TEXT = 'נסו שוב';

function RetryButton({ onRetry }) {
  return (
    <button type="button" className="button-small button-outline" onClick={onRetry}>
      {RETRY_TEXT}
    </button>
  );
}

export default RetryButton;
