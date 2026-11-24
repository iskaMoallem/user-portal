import { Outlet } from 'react-router-dom';
import useCurrentUser from '../../hooks/useCurrentUser';
import HomeNavigation from './HomeNavigation/HomeNavigation';
import './Home.css';

function buildGreeting(userName) {
  return `שלום, ${userName}`;
}

function Home() {
  const { currentUser } = useCurrentUser();

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>{buildGreeting(currentUser.name)}</h1>
        <HomeNavigation />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Home;
