import React, { useState } from 'react';

const PasswordChecker = () => {
  const [password, setPassword] = useState('');

  // Define validation rules
  const checks = [
    { label: 'At least 7 characters', test: password.length > 6 },
    { label: 'At least one uppercase letter (A-Z)', test: /[A-Z]/.test(password) },
    { label: 'At least one lowercase letter (a-z)', test: /[a-z]/.test(password) },
    { label: 'At least one number (0-9)', test: /[0-9]/.test(password) },
    { label: 'At least one special character (@$!%?&)', test: /[!@#$%^&(),.?":{}|<>]/.test(password) },
  ];

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h3>Password Validation</h3>
      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '4px',
          border: '1px solid #ccc',
          fontSize: '16px'
        }}
      />

      <ul style={{ marginTop: '15px', paddingLeft: '5px', listStyle: 'none' }}>
        {checks.map((check, index) => (
          <li 
            key={index} 
            style={{ 
              color: check.test ? '#2ecc71' : '#e74c3c', 
              fontSize: '14px',
              marginBottom: '8px',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <span style={{ marginRight: '10px' }}>
              {check.test ? '✔' : '✖'}
            </span>
            {check.label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PasswordChecker;