
# Project Blueprint

## Overview

A simple, framework-less web application that demonstrates core Firebase features, including Firestore for database operations.

## Features & Design

*   **Firebase Integration:** The application is connected to a Firebase project to leverage its backend services.
*   **Firestore Guest Book:**
    *   Users can enter their name and a message into input fields.
    *   A "Submit" button writes the new message as a document to a "guestbook" collection in Firestore.
    *   On page load, the application retrieves and displays all messages from the "guestbook" collection.
*   **Styling:** Modern and clean CSS for a pleasant user experience.

## Current Plan

*   Set up the basic HTML structure for the guest book.
*   Implement JavaScript to handle:
    *   Importing the Firestore database object.
    *   Adding new messages to Firestore.
    *   Reading and displaying existing messages from Firestore.
*   Ensure `main.js` is loaded as a module in `index.html`.
