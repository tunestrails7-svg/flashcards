import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { flashcards } from '../data/flashcards';
import styles from './CategorySelectionPage.module.css';

interface CategorySelectionPageProps {
  mode: "study" | "quiz";
}

const CategorySelectionPage: React.FC<CategorySelectionPageProps> = ({ mode }) => {
  const categories = Array.from(new Set(flashcards.map(card => card.category)));

  return (
    <div className={styles.categorySelectionContainer}>
      <h1>Select a Category for {mode === "study" ? "Study" : "Quiz"}</h1>
      <nav>
        <ul>
          {categories.map(category => (
            <li key={category}>
              <Link to={`/${mode}/${category}`} className={styles.linkButton}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link to="/" className={styles.backToHomeButton}>Back to Home</Link>
    </div>
  );
};

export default CategorySelectionPage;
