import nasaLogo from '../nasa-logo.svg';
const Header = () => {
  return (
    <header className="header">
      <h1>🔥 Wildfire Tracker — Powered By NASA</h1>
      <img src={nasaLogo} alt="NASA Logo" className="header-logo" />
    </header>
  );
};

export default Header;