const titleInput = document.getElementById("titleInput");
const noteContent = document.getElementById("noteContent");
const saveBtn = document.getElementById("saveBtn");
const totalNote = document.getElementById("totalNote");
const noteContainer = document.getElementById("noteContainer");
// STATE LAYER

let notes = [
    {
        id: Date.now(),
        title: "Sample Note",
        content: "This is a sample",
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
        console.log("Adding note:", title, content);
    if (!title && !content) return;

    notes.push({
        id: Date.now(),
        title: title,
        content: content,
        category: "all",
        createdAt: Date.now()
    });

    titleInput.value = "";
    noteContent.value = "";

    render();
}

function deleteNote(id) {
    notes = notes.filter(n => n.id !== id);
    render();
}

function updateNote(id, newData) {
    notes = notes.map(n => n.id === id ? {
        ...n, ...newData} : n
    );
    render();
}

function getFilteredNotes(notes, filter) {
    let filtered = notes;

    if (filter === "school") { 
        filtered = notes.filter(n => n.category === "school");
    }
    if (filter === "personal") {
        filtered = notes.filter(n => n.category === "personal");
    } 
    if (search) {
        filtered = filtered.filter(n => n.title.toLowerCase().includes(search.toLowerCase()));
    }
    
    return filtered;
}

//UI LAYER

function Header() {
    const total = notes.length;
    totalNote.textContent = total;
}


function NoteList(notes) {
    const fragment = document.createDocumentFragment();

    notes.forEach(note => {
        const li = NoteItem(note);
        fragment.appendChild(li);
    });
    return fragment;
}


function NoteItem(note) {
    const li = document.createElement("li");

    const input = document.createElement("input");
    input.value = note.title;

    const textarea = document.createElement("textarea");
    textarea.value = note.content;

        input.addEventListener("blur", () => {
  
                const newTitle = input.value.trim();

                if (newTitle === "") {
                    deleteNote(note.id);
                    return;
                }
                updateNote(note.id, {title: newTitle});
        });

        textarea.addEventListener("blur", () => {

                const newContent = textarea.value.trim();

                if (newContent === "") {
                    deleteNote(note.id);
                    return;
                }
                updateNote(note.id, {content: newContent });
        });

    li.append(input, textarea);
    return li;
}


function render() {
    noteContainer.innerHTML = "";

    Header();

    const displayNote = getFilteredNotes(notes, filter);

    const list = NoteList(displayNote);
    noteContainer.appendChild(list);
    
}

saveBtn.addEventListener("click", () => {
    console.log("button click");
    addNote();
});
