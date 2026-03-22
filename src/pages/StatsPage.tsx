import React from 'react';
import styles from './StatsPage.module.css';

const StatsPage: React.FC = () => {
  // For now, static content. Later, this will display actual stats.
  return (
    <div className={styles.statsPageContainer}>
      <h1>Statistics</h1>
      <p>Total cards studied: 0</p>
      <p>Correct answers: 0</p>
      <p>Incorrect answers: 0</p>
      <p>Accuracy: 0%</p>
      <h2>Breakdown by Category</h2>
      <ul>
        <li>Animals: 0%</li>
        <li>Food: 0%</li>
        <li>Verbs: 0%</li>
      </ul>
    </div>
  );
};

export default StatsPage;
