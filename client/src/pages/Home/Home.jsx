import { Outlet } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <Outlet />
    </div>
  );
}

export default Home;
