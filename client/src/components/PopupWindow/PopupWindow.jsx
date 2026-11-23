import './PopupWindow.css';

function PopupWindow({ title, onClose, children }) {
  return (
    <div className="popup-window-overlay">
      <div className="popup-window-frame">
        <div className="popup-window-header">
          <h2 className="popup-window-title">{title}</h2>
          <button className="popup-window-close-button" onClick={onClose}>
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default PopupWindow;
