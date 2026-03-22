import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { type Flashcard, flashcards as allFlashcards } from '../data/flashcards';
import FlashcardComponent from '../components/Flashcard';
import styles from './StudyPage.module.css';

const StudyPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [filteredCards, setFilteredCards] = useState<Flashcard[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);

  const [incorrectCards, setIncorrectCards] = useState<Flashcard[]>([]);

  useEffect(() => {
    if (category) {
      setFilteredCards(allFlashcards.filter(card => card.category === category));
    }
  }, [category]);

  const handleCardFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (!isCorrect) {
      setIncorrectCards(prev => [...prev, currentCard]);
    }
    setIsFlipped(false); // Flip back to Spanish side for the next card
    if (currentCardIndex < filteredCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    } else {
      alert("End of cards for this category! You got " + incorrectCards.length + " wrong."); // For now, just an alert
      // TODO: Navigate to a summary or home page, potentially passing incorrectCards
    }
  };

  const currentCard = filteredCards[currentCardIndex];

  if (!currentCard) {
    return <div className={styles.studyPageContainer}>Loading flashcards or no cards in this category.</div>;
  }

  return (
    <div className={styles.studyPageContainer}>
      <h1>Study Mode: {category?.charAt(0).toUpperCase() + category?.slice(1)}</h1>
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
