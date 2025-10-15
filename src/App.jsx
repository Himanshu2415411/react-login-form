import { useState } from 'react';
import './App.css';

function App() {
  // State for form inputs and error messages
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Handles the form submission
  const handleSubmit = (event) => {
    event.preventDefault(); // Stop browser from refreshing

    // Validation check
    if (!username || !password) {
      setErrorMessage('Both username and password are required.');
      return; // Stop if validation fails
    }

    // Clear error and log data if validation passes
    setErrorMessage('');
    console.log('Form Submitted successfully!');
    console.log('Username:', username);
    console.log('Password:', password);
    alert(`Welcome, ${username}! Check the console for data.`);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login Form</h2>
        
        {/* Validation message appears here if there's an error */}
        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <div className="input-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default App;