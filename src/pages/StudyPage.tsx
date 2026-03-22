import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { type Flashcard, flashcards as allFlashcards } from '../data/flashcards';
import FlashcardComponent from '../components/Flashcard';
import styles from './StudyPage.module.css';

interface StudyPageProps {
  mode: "study" | "redo";
}

const StudyPage: React.FC<StudyPageProps> = ({ mode }) => {
  const { category } = useParams<{ category: string }>();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [filteredCards, setFilteredCards] = useState<Flashcard[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [incorrectCards, setIncorrectCards] = useState<Flashcard[]>(() => {
    const storedIncorrect = localStorage.getItem('incorrectCards');
    return storedIncorrect ? JSON.parse(storedIncorrect) : [];
  });
  const [sessionEnded, setSessionEnded] = useState(false);

  useEffect(() => {
    if (category) {
      let cardsToStudy: Flashcard[] = [];
      if (mode === "study") {
        cardsToStudy = allFlashcards.filter(card => card.category === category);
      } else if (mode === "redo") {
        // Filter incorrect cards for the current category
        cardsToStudy = incorrectCards.filter(card => card.category === category);
      }
      setFilteredCards(cardsToStudy);
      setCurrentCardIndex(0); // Reset for new session
      setSessionEnded(false);
      setIsFlipped(false);
    }
  }, [category, mode]); // Removed incorrectCards from dependencies

  useEffect(() => {
    localStorage.setItem('incorrectCards', JSON.stringify(incorrectCards));
  }, [incorrectCards]);

  const handleCardFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (!isCorrect) {
      // Only add to incorrectCards if it's not already there (to prevent duplicates during redo)
      if (currentCard && !incorrectCards.some(card => card.spanish === currentCard.spanish && card.english === currentCard.english)) {
        setIncorrectCards(prev => [...prev, currentCard]);
      }
    } else {
      // If a card is answered correctly in redo mode, remove it from incorrectCards
      if (mode === "redo" && currentCard) {
        setIncorrectCards(prev => prev.filter(card => !(card.spanish === currentCard.spanish && card.english === currentCard.english)));
      }
    }
    setIsFlipped(false); // Flip back to Spanish side for the next card
    if (currentCardIndex < filteredCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    } else {
      setSessionEnded(true); // End the session
    }
  };

  const currentCard = filteredCards[currentCardIndex];

  if (!currentCard && !sessionEnded) {
    return <div className={styles.studyPageContainer}>No cards to study in this category or loading.</div>;
  }

  if (sessionEnded) {
    return (
      <div className={styles.studyPageContainer}>
        <h1>Study Session Ended for {category?.charAt(0).toUpperCase() + category?.slice(1)} ({mode === "redo" ? "Redo Mode" : "Study Mode"})</h1>
        {incorrectCards.length > 0 && mode !== "redo" && (
          <p>You got {incorrectCards.length} cards wrong in this session.</p>
        )}
        {incorrectCards.length > 0 && (
          <Link to={`/redo/${category}`} className={styles.redoButton}>Redo Wrong Cards</Link>
        )}
        {mode === "redo" && incorrectCards.filter(card => card.category === category).length === 0 && (
          <p>All incorrect cards in this category have been mastered! Great job!</p>
        )}
        <Link to="/" className={styles.homeButton}>Back to Home</Link>
        {mode === "redo" && (
          <button onClick={() => setIncorrectCards([])} className={styles.resetRedoButton}>Reset All Wrong Cards</button>
        )}
      </div>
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
