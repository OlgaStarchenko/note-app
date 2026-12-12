const fs = require("fs/promises");
const path = require("path");
const chalk = require("chalk");

const notesPath = path.join(__dirname, "db.json");

async function getNotes() {
  const notes = await fs.readFile(notesPath, "utf-8");
  return JSON.parse(notes);
}

async function saveNotes(notes) {
  await fs.writeFile(notesPath, JSON.stringify(notes, null, 2));
}

async function addNote(note) {
  const notes = await getNotes();

  notes.push({
    id: Date.now().toString(),
    title: note.title,
  });

  await saveNotes(notes);

  console.log(chalk.green("Note was added!"));
}

async function printNotes() {
  const notes = await getNotes();

  console.log(chalk.blue("Here is the list of notes:"));

  notes.forEach((note) => {
    console.log(`${note.id} ${note.title}`);
  });
}

async function removeNote(id) {
  const notes = await getNotes();
  const filteredNotes = notes.filter((note) => note.id !== id);

  if (notes.length === filteredNotes.length) {
    console.log(chalk.red(`Note with id="${id}" not found!`));
    return;
  }

  await saveNotes(filteredNotes);

  console.log(chalk.green(`Note with id="${id}" has been removed!`));
}

module.exports = {
  addNote,
  printNotes,
  removeNote,
};
