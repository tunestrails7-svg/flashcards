import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategorySelectionPage from './pages/CategorySelectionPage';
import StudyPage from './pages/StudyPage';

import StatsPage from './pages/StatsPage';
import QuizPage from './pages/QuizPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/study" element={<CategorySelectionPage mode="study" />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/study/:category" element={<StudyPage mode="study" />} />
        <Route path="/redo/:category" element={<StudyPage mode="redo" />} />
        <Route path="/stats" element={<StatsPage />} />
      </Routes>
    </Router>
  );
}

export default App;