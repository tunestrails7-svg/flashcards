import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { type Flashcard, flashcards as allFlashcards } from '../data/flashcards';
import { filterCardsByCategory } from '../utils/cardUtils';
import useIncorrectCards from './useIncorrectCards';

interface UseFlashcardSessionProps {
  mode: "study" | "redo";
}

// This custom hook manages the core logic for a flashcard study session.
const useFlashcardSession = ({ mode }: UseFlashcardSessionProps) => {
  const { category } = useParams<{ category: string }>();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [filteredCards, setFilteredCards] = useState<Flashcard[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [sessionEnded, setSessionEnded] = useState(false);
  const { incorrectCards, setIncorrectCards } = useIncorrectCards();

  // Effect to initialize filteredCards based on category and mode.
  // It also resets the session and checks if there are cards to study.
  useEffect(() => {
    if (category) {
      let cardsToStudy: Flashcard[] = [];
      if (mode === "study") {
        // Filter all flashcards by the current category for study mode.
        cardsToStudy = filterCardsByCategory(allFlashcards, category);
      } else if (mode === "redo") {
        // Filter incorrect cards for the current category in redo mode.
        cardsToStudy = filterCardsByCategory(incorrectCards, category);
      }
      setFilteredCards(cardsToStudy);
      setCurrentCardIndex(0); // Reset for new session
      // If no cards are available, mark the session as ended.
      if (cardsToStudy.length === 0) {
        setSessionEnded(true);
      } else {
        setSessionEnded(false);
      }
      setIsFlipped(false);
    }
  }, [category, mode, incorrectCards]);

  // Effect to determine when a study session has ended.
  // This happens when all filtered cards have been reviewed or if there are no cards in redo mode.
  useEffect(() => {
    if (filteredCards.length > 0 && currentCardIndex >= filteredCards.length) {
      setSessionEnded(true);
    } else if (filteredCards.length === 0 && mode === "redo") { // For redo mode, if no cards, session ends
      setSessionEnded(true);
    }
    // Explicitly setting to false only when a new session starts based on filteredCards or category change
    // Otherwise, it should remain true once set, until a new session begins
    if (filteredCards.length > 0 && currentCardIndex === 0 && !sessionEnded) {
      setSessionEnded(false);
    }
  }, [currentCardIndex, filteredCards, mode, sessionEnded]);

  const handleCardFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return {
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
  };
};

export default useFlashcardSession;
