import { useLocation, useNavigate } from 'react-router-dom';
import WelcomeLogin from './WelcomeLogin';

export default function WelcomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const registered = new URLSearchParams(location.search).get('registered') === '1';

  const handleClose = () => {
    navigate('/');
  };

  const handleGuestEnter = () => {
    navigate('/shop');
  };

  return (
    <div className="login-page">
      <WelcomeLogin pageMode onClose={handleClose} onGuestEnter={handleGuestEnter} infoMessage={registered ? 'Account created successfully. Please sign in.' : ''} />
    </div>
  );
}
