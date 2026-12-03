import { Link } from 'react-router-dom';
import armLogo from '../../../assets/images/arm_circle_logo-nbg.png';
import './NotFound.css';

const NotFound = () => {
  return (
    <main className="not-found-page">
      <section className="not-found-card" aria-labelledby="not-found-heading">
        <div className="not-found-status">
          <span>404</span>
        </div>
        <div className="not-found-content">
          <div className="not-found-brand">
            <img src={armLogo} alt="" width="42" height="42" />
            <span>ARM Solution Enterprises</span>
          </div>
          <div>
            <h1 id="not-found-heading">Page not found</h1>
            <p>The page may have moved, or the address may be incorrect.</p>
          </div>
          <Link to="/" className="not-found-home">
            <span aria-hidden="true">&larr;</span>
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
};

export default NotFound;
