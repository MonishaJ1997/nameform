import React, { useState } from 'react';

const NameForm = () => {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    setSubmittedName(name);
    setName(''); // Clear input after submit
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial', maxWidth: '400px', margin: 'auto' }}>
      <h2>🙋‍♂️ Name Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: '10px',
            width: '100%',
            marginBottom: '10px',
            fontSize: '16px',
          }}
        />
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            backgroundColor: '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
          }}
        >
          Submit
        </button>
      </form>

      {submittedName && (
        <p style={{ marginTop: '20px', fontSize: '18px' }}>
          Hello, <strong>{submittedName}</strong>!
        </p>
      )}
    </div>
  );
};

export default NameForm;
