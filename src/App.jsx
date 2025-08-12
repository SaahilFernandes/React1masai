import React, { useState, useEffect } from 'react';
import './App.css';
import MovieCard from './component/MovieCard';
import GuestList from './component/GuestList';
import Counter from './component/Counter';
import PlanForm from './component/PlanForm';

import slideshowMovieData from './assets/data'; 

function App() {
  const [plan, setPlan] = useState({ title: '', date: '', location: '' });
  // --- NEW STATE FOR SAVED PLANS ---
  // Initialize with plans from localStorage or an empty array
  const [savedPlans, setSavedPlans] = useState(() => {
    const storedPlans = localStorage.getItem('moviePlans');
    return storedPlans ? JSON.parse(storedPlans) : [];
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  // --- SAVE PLANS TO LOCALSTORAGE WHENEVER THEY CHANGE ---
  useEffect(() => {
    localStorage.setItem('moviePlans', JSON.stringify(savedPlans));
  }, [savedPlans]);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slideshowMovieData.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === slideshowMovieData.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const currentSlideshowMovie = slideshowMovieData[currentIndex];

  // --- FUNCTION TO HANDLE FORM SUBMISSION ---
  const handlePlanSubmit = () => {
    if (!plan.title || !plan.date || !plan.location) {
      alert("Please fill out all fields before submitting!");
      return;
    }
    // Add the current plan to the array of saved plans
    setSavedPlans(prevPlans => [...prevPlans, plan]);
    // Clear the form for the next entry
    setPlan({ title: '', date: '', location: '' });
  };
  
  // --- FUNCTION TO CLEAR ALL SAVED PLANS ---
  const clearAllPlans = () => {
    setSavedPlans([]);
    // localStorage.removeItem('moviePlans') would also work here
  };

  return (
    <div className="App">
      <h1>Movie Night Planner</h1>
      <div className="container">
        <div className="planning-column">
          <h2>Planning Tools</h2>
          <div className="slideshow-wrapper">
            {/* ... slideshow code remains the same ... */}
            <div className="slideshow-container">
              <button onClick={goToPrevious} className="slideshow-btn prev-btn">&lt;</button>
              <MovieCard {...currentSlideshowMovie} />
              <button onClick={goToNext} className="slideshow-btn next-btn">&gt;</button>
            </div>
            <div className="slideshow-dots">
              {slideshowMovieData.map((_, slideIndex) => (
                <div
                  key={slideIndex}
                  className={`dot ${currentIndex === slideIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(slideIndex)}
                />
              ))}
            </div>
          </div>
          <GuestList />
          <Counter />
        </div>

        <div className="form-column">
          <h2>Create Your Plan</h2>
          {/* Pass the submit handler to the form */}
          <PlanForm plan={plan} onPlanChange={setPlan} onSubmitPlan={handlePlanSubmit} />
          
          <div className="live-preview">
            <h3>Live Preview</h3>
            <p><strong>Movie:</strong> {plan.title || '...'}</p>
            <p><strong>Date:</strong> {plan.date || '...'}</p>
            <p><strong>Location:</strong> {plan.location || '...'}</p>
          </div>

          {/* --- NEW SECTION TO DISPLAY SAVED PLANS --- */}
          <div className="saved-plans-section">
            <h3>Saved Plans ({savedPlans.length})</h3>
            {savedPlans.length > 0 && (
              <button onClick={clearAllPlans} className="clear-all-btn">Clear All</button>
            )}
            <div className="saved-plans-list">
              {savedPlans.length > 0 ? (
                savedPlans.map((p, index) => (
                  <div key={index} className="saved-plan-card">
                    <h4>{p.title}</h4>
                    <p><strong>When:</strong> {p.date}</p>
                    <p><strong>Where:</strong> {p.location}</p>
                  </div>
                ))
              ) : (
                <p>No plans saved yet. Fill out the form to add one!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;