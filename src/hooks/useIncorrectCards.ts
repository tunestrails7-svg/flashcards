import { useState, useEffect } from 'react';
import { type Flashcard } from '../data/flashcards';

// This custom hook manages the state and persistence of incorrect flashcards.
const useIncorrectCards = () => {
  const [incorrectCards, setIncorrectCards] = useState<Flashcard[]>(() => {
    // Initialize incorrectCards state from localStorage to persist across sessions.
    const storedIncorrect = localStorage.getItem('incorrectCards');
    return storedIncorrect ? JSON.parse(storedIncorrect) : [];
  });

  useEffect(() => {
    // Persist the incorrectCards state to localStorage whenever it changes.
    localStorage.setItem('incorrectCards', JSON.stringify(incorrectCards));
  }, [incorrectCards]);

  return { incorrectCards, setIncorrectCards };
};

export default useIncorrectCards;
