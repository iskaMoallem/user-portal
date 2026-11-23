import { Link } from 'react-router-dom';
import { ROOT_PATH } from '../../routes/appPaths';
import './NotFound.css';

function NotFound() {
  return (
    <div className="not-found-page">
      <p className="not-found-code">404</p>
      <h1 className="not-found-title">הדף לא נמצא</h1>
      <p className="not-found-text">הכתובת שהקלדת לא קיימת, או שהדף הועבר למקום אחר.</p>
      <Link to={ROOT_PATH} className="not-found-link">
        חזרה לדף הראשי
      </Link>
    </div>
  );
}

export default NotFound;
