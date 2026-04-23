const titleInput = document.getElementById("titleInput");
const noteContent = document.getElementById("noteContent");
const saveBtn = document.getElementById("saveBtn");
const totalNote = document.getElementById("totalNote");
// STATE LAYER

let notes = [
    {
        id: Date.now(),
        title: "text",
        content: "text",
        category: "all",
        createdAt: Date.now()
    }
];

let filter = "all";
let search = "";

// LOGIC LAYER

function addNote() {
    const title = titleInput.value.trim();
    const content = noteContent.value.trim();

    notes.push({
        id: Date.now(),
        title: "text",
        content: "text",
        category: "all",
        createdAt: Date.now()
    });

}

function deleteNote(id) {
    notes = notes.filter(n => n.id !== id);
}

function updateNote(id, newData) {
    notes = notes.map(n => n.id === id ? {
        ...n, ...newData} : n
    );
    notes = notes.map(n => n.id === id ? {
        ...n, ...newData} : n
    );
}

function getFilteredNotes(notes, filter) {
    if (filter === "school") return notes.filter(n => n.category === "school");
    if (filter === "personal") return notes.filter(n => n.category === "personal");
    return notes;
}

//UI LAYER

function Header() {
    const total = notes.length;
    totalNote.textContent = total;
}


function NoteItem(note) {
    
}


function NoteList(notes) {

}

