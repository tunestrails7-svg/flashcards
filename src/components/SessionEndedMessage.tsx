import React from 'react';
import { Link } from 'react-router-dom';
import { type Flashcard } from '../data/flashcards';
import { filterCardsByCategory } from '../utils/cardUtils';
import styles from '../pages/StudyPage.module.css';

interface SessionEndedMessageProps {
  category: string | undefined;
  mode: "study" | "redo";
  incorrectCards: Flashcard[];
  onResetRedo: () => void;
}

// SessionEndedMessage component displays a message when a study session concludes.
const SessionEndedMessage: React.FC<SessionEndedMessageProps> = ({ category, mode, incorrectCards, onResetRedo }) => {
  const categoryName = category?.charAt(0).toUpperCase() + category?.slice(1);
  const incorrectCardsForCategory = filterCardsByCategory(incorrectCards, category || '');

  return (
    <div className={styles.studyPageContainer}>
      <h1>Study Session Ended for {categoryName} ({mode === "redo" ? "Redo Mode" : "Study Mode"})</h1>
      {incorrectCards.length > 0 && mode !== "redo" && (
        // Display the number of incorrect cards if in study mode and there are incorrect cards.
        <p>You got {incorrectCards.length} cards wrong in this session.</p>
      )}
      {incorrectCards.length > 0 && (
        // Link to redo wrong cards if there are any incorrect cards.
        <Link to={`/redo/${category}`} className={styles.redoButton}>Redo Wrong Cards</Link>
      )}
      {mode === "redo" && incorrectCardsForCategory.length === 0 && (
        // Message for mastering all incorrect cards in redo mode.
        <p>All incorrect cards in this category have been mastered! Great job!</p>
      )}
      <Link to="/" className={styles.homeButton}>Back to Home</Link>
      {mode === "redo" && (
        // Button to reset all wrong cards if in redo mode.
        <button onClick={onResetRedo} className={styles.resetRedoButton}>Reset All Wrong Cards</button>
      )}
    </div>
  );
};

export default SessionEndedMessage;
