const yargs = require("yargs/yargs");
const { hideBin } = require("yargs/helpers");

const app = yargs(hideBin(process.argv));
const { addNote, printNotes, removeNote } = require("./notes.controller");

app.command({
  command: "add",
  describe: "Add new note to list",
  builder: {
    title: {
      describe: "Note title",
      demandOption: true,
      type: "string",
    },
  },
  handler: (argv) => addNote({ title: argv.title }),
});

app.command({
  command: "list",
  describe: "Print all notes",
  handler: () => printNotes(),
});

app.command({
  command: "remove",
  describe: "Remove note by id",
  builder: {
    id: {
      describe: "Note ID",
      demandOption: true,
      type: "string",
    },
  },
  handler: (argv) => removeNote(argv.id),
});

app.parse();
