import { useState } from 'react';
import { ContactDetail } from './components/contact/ContactDetail';
import './App.css';

function App() {
  // Assumption: For demo purposes, allowing user to select different contacts
  // In real app, this might come from URL params or props
  const [selectedContactId, setSelectedContactId] = useState<string>('1');

  const availableContacts = [
    { id: '1', name: 'Rony De Sousa' },
    { id: '2', name: 'Paige Chamberlin' },
    { id: '3', name: 'Ashley Wright' },
    { id: '444', name: 'This one does not exist' },
  ];

  return (
    <div className="app">
      <header style={{
        padding: '1rem',
        borderBottom: '1px solid #ddd',
        marginBottom: '2rem'
      }}>
        <h1>Contact Detail View</h1>

        {/* Simple contact selector for demo */}
        <div style={{ marginTop: '1rem' }}>
          <label htmlFor="contact-select" style={{ marginRight: '0.5rem' }}>
            Select Contact:
          </label>
          <select
            id="contact-select"
            value={selectedContactId}
            onChange={(e) => setSelectedContactId(e.target.value)}
            style={{
              padding: '0.25rem 0.5rem',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          >
            {availableContacts.map(contact => (
              <option key={contact.id} value={contact.id}>
                {contact.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main style={{
        maxWidth: '600px',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        <ContactDetail contactId={selectedContactId} />
      </main>
    </div>
  );
}

export default App;
