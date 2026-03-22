import React, { useState } from 'react';
import './Flashcard.css'; // We will create this file for styling

interface FlashcardProps {
  spanish: string;
  english: string;
  onFlip: () => void; // Add onFlip prop
}

const Flashcard: React.FC<FlashcardProps> = ({ spanish, english, onFlip }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    onFlip(); // Call onFlip when the card is flipped
  };

  return (
    <div className={`flashcard-container ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
      <div className="flashcard-inner">
        <div className="flashcard-front">
          <h2>{spanish}</h2>
        </div>
        <div className="flashcard-back">
          <h2>{english}</h2>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
