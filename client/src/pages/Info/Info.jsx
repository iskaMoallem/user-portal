import { useNavigate } from 'react-router-dom';
import PopupWindow from '../../sharedComponents/PopupWindow/PopupWindow';
import useCurrentUser from '../../hooks/useCurrentUser';
import { buildHomePath } from '../../routes/appPaths';
import './Info.css';

const NOT_PROVIDED_TEXT = 'לא צוין';

function buildUserDetails(user) {
  return [
    { label: 'שם מלא', value: user.name },
    { label: 'שם משתמש', value: user.username },
    { label: 'אימייל', value: user.email },
    { label: 'טלפון', value: user.phone },
    { label: 'רחוב', value: user.address?.street },
    { label: 'עיר', value: user.address?.city },
    { label: 'חברה', value: user.company?.name },
  ];
}

function Info() {
  const { currentUser } = useCurrentUser();
  const navigate = useNavigate();

  function closeInfo() {
    navigate(buildHomePath(currentUser.username));
  }

  const detailRows = buildUserDetails(currentUser).map((detail) => (
    <div key={detail.label} className="info-row">
      <span className="info-label">{detail.label}</span>
      <span className="info-value">{detail.value || NOT_PROVIDED_TEXT}</span>
    </div>
  ));

  return (
    <PopupWindow title="הפרטים שלי" onClose={closeInfo}>
      {detailRows}
    </PopupWindow>
  );
}

export default Info;
