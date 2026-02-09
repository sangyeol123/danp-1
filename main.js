import { db } from './firebase.js';
import { collection, addDoc, getDocs } from 'https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js';

const guestbookForm = document.getElementById('guestbook-form');
const guestbookEntries = document.getElementById('guestbook-entries');

// Function to add a new message to Firestore
const addMessage = async (name, message) => {
  try {
    const docRef = await addDoc(collection(db, 'guestbook'), {
      name: name,
      message: message,
      timestamp: new Date()
    });
    console.log('Document written with ID: ', docRef.id);
    // Refresh the guestbook to show the new message
    loadGuestbook();
  } catch (e) {
    console.error('Error adding document: ', e);
  }
};

// Function to load and display all messages from Firestore
const loadGuestbook = async () => {
  guestbookEntries.innerHTML = ''; // Clear existing entries
  const querySnapshot = await getDocs(collection(db, 'guestbook'));
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    const entry = document.createElement('div');
    entry.classList.add('guestbook-entry');
    entry.innerHTML = `<p><strong>${data.name}:</strong> ${data.message}</p>`;
    guestbookEntries.appendChild(entry);
  });
};

// Event listener for the form submission
guestbookForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const message = document.getElementById('message').value;
  addMessage(name, message);
  guestbookForm.reset();
});

// Load the guestbook when the page loads
window.onload = loadGuestbook;
