import { useState } from 'react';
import { Link } from 'react-router-dom';
import { flashcards as allFlashcards } from '../data/flashcards';
import FlashcardComponent from '../components/Flashcard';
import SessionEndedMessage from '../components/SessionEndedMessage'; // Import the new component
import useFlashcardSession from '../hooks/useFlashcardSession'; // Import the new session hook
import { isCardInList, removeCardFromList } from '../utils/cardUtils'; // Import card utility functions
import styles from './StudyPage.module.css';

interface StudyPageProps {
  mode: "study" | "redo";
}

const StudyPage: React.FC<StudyPageProps> = ({ mode }) => {
  const {
    category,
    currentCardIndex,
    setCurrentCardIndex,
    filteredCards,
    isFlipped,
    setIsFlipped,
    sessionEnded,
    setSessionEnded,
    incorrectCards,
    setIncorrectCards,
    handleCardFlip,
  } = useFlashcardSession({ mode });

  const handleAnswer = (isCorrect: boolean) => {
    // If the user answered incorrectly, add the current card to the list of incorrect cards.
    if (!isCorrect) {
      // Prevent adding duplicate cards to the incorrect pile during redo sessions.
      if (currentCard && !isCardInList(currentCard, incorrectCards)) {
        setIncorrectCards(prev => [...prev, currentCard]);
      }
    } else {
      // If the user answered correctly in redo mode, remove the card from incorrect cards.
      if (mode === "redo" && currentCard) {
        setIncorrectCards(prev => removeCardFromList(currentCard, prev));
      }
    }
    setIsFlipped(false); // Flip the card back to Spanish side for the next card.
    if (currentCardIndex < filteredCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    } else {
      // If it's the last card, end the session.
      setSessionEnded(true);
    }
  };

  const currentCard = filteredCards[currentCardIndex];

  if (!currentCard && !sessionEnded) {
    return <div className={styles.studyPageContainer}>No cards to study in this category or loading.</div>;
  }

  if (sessionEnded) {
    return (
      <SessionEndedMessage
        category={category}
        mode={mode}
        incorrectCards={incorrectCards}
        onResetRedo={() => setIncorrectCards([])}
      />
    );
  }

  return (
    <div className={styles.studyPageContainer}>
      <h1>{mode === "study" ? "Study Mode" : "Redo Mode"}: {category?.charAt(0).toUpperCase() + category?.slice(1)}</h1>
      <Link to={mode === "study" ? "/study" : "/quiz"} className={styles.backToCategoriesButton}>Back to Categories</Link>
      <div className={styles.flashcardWrapper}>
        <FlashcardComponent 
          spanish={currentCard.spanish} 
          english={currentCard.english} 
          onFlip={handleCardFlip} // Pass the flip handler
        />
      </div>
      {isFlipped && (
        <div className={styles.buttonContainer}>
          <button onClick={() => handleAnswer(true)}>✅ I got it right</button>
          <button onClick={() => handleAnswer(false)}>❌ I got it wrong</button>
        </div>
      )}
    </div>
  );
};


export default StudyPage;
