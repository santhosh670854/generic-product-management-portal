import { useNavigate } from 'react-router-dom';
import WelcomeLogin from './WelcomeLogin';

export default function WelcomePage() {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate('/');
  };

  const handleGuestEnter = () => {
    navigate('/shop');
  };

  return (
    <div className="login-page">
      <WelcomeLogin pageMode onClose={handleClose} onGuestEnter={handleGuestEnter} />
    </div>
  );
}
