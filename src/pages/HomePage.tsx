import React from 'react';
import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';

const HomePage: React.FC = () => {
  return (
    <div className={styles.homePageContainer}>
      <h1>Welcome to Spanish Flashcards!</h1>
      <nav>
        <ul>
          <li>
            <Link to="/study" className={styles.linkButton}>Study Mode</Link>
          </li>
          <li>
            <Link to="/quiz" className={styles.linkButton}>Quiz Mode</Link>
          </li>
          <li>
            <Link to="/stats" className={styles.linkButton}>Stats Page</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default HomePage;
