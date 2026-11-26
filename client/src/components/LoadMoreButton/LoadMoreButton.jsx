import EmptyListMessage from '../EmptyListMessage/EmptyListMessage';
import './LoadMoreButton.css';

function LoadMoreButton({ hasMoreItems, isLoadingNextPage, onLoadMore, loadMoreText, noMoreItemsText }) {
  if (!hasMoreItems) {
    return <EmptyListMessage message={noMoreItemsText} />;
  }

  return (
    <div className="load-more">
      <button
        type="button"
        className="button-outline"
        onClick={onLoadMore}
        disabled={isLoadingNextPage}
      >
        {loadMoreText}
      </button>
    </div>
  );
}

export default LoadMoreButton;
