import {
  createItem,
  deleteItem,
  listItems,
  markItem,
  updateItem,
} from "./functions/crudFunctions.js";

const [, , action, ...args] = process.argv;

export function crud() {
  try {
    switch (action) {
      case "add":
        const task = args.join(" ");
        createItem(task);
        break;
      case "update": {
        const [id, ...task] = args;
        const newTask = task.join(" ")
        updateItem(id, newTask);
        break;
      }
      case "delete": {
        const [id] = args;
        deleteItem(id);
        break
      }
      case "mark-in-progress":{
        const [id] = args
        markItem(action, id)
        break
      }
      case "mark-done":{
        const [id] = args
        markItem(action, id)
        break
      }
      case "list":
        const [status] = args
        listItems(status)
        break
      default:
        throw new Error("Accion invalida");
        break;
    }
  } catch (err) {
    console.error(err);
  }
}
