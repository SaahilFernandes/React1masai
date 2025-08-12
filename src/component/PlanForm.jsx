import React from 'react';
import Section from './Section';
// Receive the new onSubmitPlan prop
const PlanForm = ({ plan, onPlanChange, onSubmitPlan }) => {
  const handleChange = (e) => {
    onPlanChange({
      ...plan,
      [e.target.name]: e.target.value,
    });
  };
  
  // This function will now handle the form's submit event
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    onSubmitPlan(); // Call the function from the App component
  };

  const charCount = plan.title.length;

  // Use the new handleSubmit function for the form's onSubmit event
  return (
    <form onSubmit={handleSubmit}>
      <Section title="Plan Details">
        <div className="form-field">
          <label htmlFor="title">Movie Title</label>
          <input type="text" id="title" name="title" value={plan.title} onChange={handleChange} maxLength="30"/>
          <span className="char-count">{charCount} / 30</span>
        </div>
        
        <div className="form-field">
          <label htmlFor="date">Date</label>
          <input type="date" id="date" name="date" value={plan.date} onChange={handleChange}/>
        </div>

        <div className="form-field">
          <label htmlFor="location">Location</label>
          <input type="text" id="location" name="location" value={plan.location} onChange={handleChange}/>
        </div>
        
        {/* --- ADD A REAL SUBMIT BUTTON --- */}
        <div className="form-field">
          <button type="submit" className="submit-btn">Save Plan</button>
        </div>
      </Section>
    </form>
  );
};

export default PlanForm;