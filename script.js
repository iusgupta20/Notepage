const saveButton = document.getElementById('saveButton');
const noteInput = document.getElementById('noteInput');
const notesContainer = document.getElementById('notesContainer');
function loadNotes() {
    const savedNotes = getNotesFromStorage();
    displayNotes(savedNotes);
}
function getNotesFromStorage() {
    const notesJSON = localStorage.getItem('notes');
    if (notesJSON) {
        return JSON.parse(notesJSON);
    }
    return [];
}
function displayNotes(notes) {
    notesContainer.innerHTML = '';
    if (notes.length === 0) {
        notesContainer.innerHTML = '<div class="empty-notes">No notes saved yet. Write a note above and click "Save Note"!</div>';
        return;
    }
    for (let i = 0; i < notes.length; i++) {
        const note = notes[i];
        const noteElement = document.createElement('div');
        noteElement.className = 'note-card';
        noteElement.innerHTML = `
            <div class="note-date">${note.date}</div>
            <div class="note-content">${note.text}</div>
        `; 
        notesContainer.appendChild(noteElement);
    }
}
function saveNote() {
    const noteText = noteInput.value.trim();
    if (noteText === '') {
        alert('Please write a note before saving!');
        return;
    }
    const note = {
        text: noteText,
        date: new Date().toLocaleString()
    };
    let savedNotes = getNotesFromStorage();
    savedNotes.unshift(note);
    saveNotesToStorage(savedNotes);
    noteInput.value = '';
    displayNotes(savedNotes);
        alert('Note saved successfully!');
}
function saveNotesToStorage(notes) {
    const notesJSON = JSON.stringify(notes);
    localStorage.setItem('notes', notesJSON);
}
function setupEventListeners() {
    saveButton.addEventListener('click', saveNote);
    document.addEventListener('keydown', function(event) {
        if (event.ctrlKey && event.key === 's') {
            event.preventDefault();
            saveNote();
        }
    });
}

function init() {
    loadNotes();
    setupEventListeners();
}
document.addEventListener('DOMContentLoaded', init);