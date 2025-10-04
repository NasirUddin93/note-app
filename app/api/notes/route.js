import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "notes.json");

// Helper function to read notes
function readNotes() {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]));
  }
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
}

// Helper function to write notes
function writeNotes(notes) {
  fs.writeFileSync(filePath, JSON.stringify(notes, null, 2));
}

export async function GET() {
  const notes = readNotes();
  return new Response(JSON.stringify(notes), { status: 200 });
}

export async function POST(req) {
  const newNote = await req.json();
  const notes = readNotes();
  newNote.id = Date.now(); // simple id
  notes.push(newNote);
  writeNotes(notes);
  return new Response(JSON.stringify(newNote), { status: 201 });
}

export async function PUT(req) {
  const updatedNote = await req.json();
  let notes = readNotes();
  notes = notes.map((note) =>
    note.id === updatedNote.id ? updatedNote : note
  );
  writeNotes(notes);
  return new Response(JSON.stringify(updatedNote), { status: 200 });
}

export async function DELETE(req) {
  const { id } = await req.json();
  let notes = readNotes();
  notes = notes.filter((note) => note.id !== id);
  writeNotes(notes);
  return new Response(null, { status: 204 });
}
