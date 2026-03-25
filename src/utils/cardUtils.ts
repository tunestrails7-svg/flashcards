import { type Flashcard } from '../data/flashcards';

// Checks if a flashcard exists in a given list of flashcards.
export const isCardInList = (card: Flashcard, cardList: Flashcard[]): boolean => {
  return cardList.some(item => item.spanish === card.spanish && item.english === card.english);
};

// Removes a specific flashcard from a list of flashcards.
export const removeCardFromList = (card: Flashcard, cardList: Flashcard[]): Flashcard[] => {
  return cardList.filter(item => !(item.spanish === card.spanish && item.english === card.english));
};

// Filters flashcards by category.
export const filterCardsByCategory = (cards: Flashcard[], category: string): Flashcard[] => {
  return cards.filter(card => card.category === category);
};
