import { error, log } from "node:console";
import fs from "node:fs/promises";
import path from "node:path";

// save the file path
const __dirname = path.dirname(new URL(import.meta.url).pathname);
const dataFilePath = path.join(__dirname, "../data", "data.json");

// Check if the data file exists, if not create it
try {
  await fs.access(dataFilePath);
  const raw = await fs.readFile(dataFilePath, "utf8");
  const parsed = JSON.parse(raw)
  if(!Array.isArray(parsed)) {
    await fs.writeFile(dataFilePath, JSON.stringify([]), "utf8");
  }

} catch {
  console.log("La lista no existe.");
  await fs.writeFile(dataFilePath, JSON.stringify([]), "utf8");
  console.log("Lista creada");
}

//parse the data file
const data = JSON.parse(await fs.readFile(dataFilePath, "utf8"));

function validID(id) {
  const numId = Number(id);
  if (Number.isNaN(numId) || numId <= 0) {
    throw new Error("Id inválido");
  }
  return numId;
}

//create item function
async function createItem(task) {
  if (task === undefined || task.length === 0) {
    throw new Error("La tarea no puede estar vacia");
  }
  const maxId = Math.max(0, ...data.map((item) => item.id));
  const id = maxId + 1;

  const Item = {
    id: id,
    description: task,
    status: "in-progress",
    createdAt: new Date().toDateString(),
    updatesAt: null,
  };

  data.push(Item);
  await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2), "utf8");
}

async function updateItem(id, newTask) {
  const numId = validID(id);

  const item = data.find((item) => item.id === numId);

  if (!item) {
    throw new Error("No existe ningun elemento con ese id");
  }

  if (newTask === undefined || newTask.length === 0) {
    throw new Error("La tarea no puede estar vacia");
  }

  item.description = newTask;
  item.updatesAt = new Date().toDateString();
  await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2), "utf8");
  console.log(`La tarea ${id} fue actualizada`);
}

async function deleteItem(id) {
  const numId = validID(id);
  const item = data.find((item) => item.id === numId);

  if (!item) {
    throw new Error("No existe ningun elemento con ese id");
  }

  item.status = "delete";
  await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2), "utf8");
}

async function markItem(mark, id) {
  const numId = validID(id);

  const item = data.find((item) => item.id === numId);

  if (!item) {
    throw new Error("No existe ningun elemento con ese id o este es invalido");
  }

  if (item.status === "delete") {
    throw new Error("Ese elemento fue eliminado");
  }

  if (mark === "mark-in-progress") {
    item.status = "in-progress";
  }

  if (mark === "mark-done") {
    item.status = "done";
  }

  await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2), "utf8");
}

function listItems(status) {
  const validStatus = ["done", "in-progress", "todo", undefined];

  if (!validStatus.includes(status)) {
    throw new Error("Ese estado es invalido");
  }

  let items;

  if (status === undefined) {
    items = data.filter((item) => item.status !== "delete");
  } else {
    items = data.filter((item) => item.status === status);
  }

  items.forEach((item) => console.log(item));
}

export { createItem, updateItem, deleteItem, markItem, listItems };
