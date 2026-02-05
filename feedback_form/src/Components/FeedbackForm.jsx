import React, { useState } from 'react';
import './FeedbackForm.css'; // Import CSS for styling

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    feedback: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const confirmationMessage = `
      Név: ${formData.name}
      Email: ${formData.email}
      Visszajelzés: ${formData.feedback}
    `;
    const isConfirmed = window.confirm(`Kérlek, erősítsd meg az adataidat:\n\n${confirmationMessage}`);
    if (isConfirmed) {
      console.log('Visszajelzés beküldése:', formData);
      setFormData({
        name: '',
        email: '',
        feedback: ''
      });
      alert('Köszönjük értékes visszajelzésedet!');
    }
  };

  return (
    <>
      <nav>
        Tell Us What You Think
      </nav>
      <form onSubmit={handleSubmit} className="feedback-form">
        <h2>We'd Love to Hear From You!</h2>
        <p>Please share your feedback with us.</p>
        <input
          type="text"
          name="name"
          placeholder="A te neved"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="A te e-mail címed"
          value={formData.email}
          onChange={handleChange}
        />
        <textarea
          name="feedback"
          placeholder="A te visszajelzésed"
          value={formData.feedback}
          onChange={handleChange}
        ></textarea>
        <button type="submit">Visszajelzés beküldése</button>
      </form>
    </>
  );
};

export default FeedbackForm;