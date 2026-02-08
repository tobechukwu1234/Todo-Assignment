import TodoModel from "../models/todo.model.js";

export const getAllTodos = async (req, res) => {
  try {
    const todos = await TodoModel.find(); // Fetch all todos from the database
    if (todos.length <= 0) {
      return res.status(404).json({
        status: "failed",
        message: "No todos found"
      });
    }
    res.status(200).json({
      status: "success",
      data: todos
    });
  } catch (error) {
    console.log("Error fetching todos:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}

export const createTodo = async (req, res) => {
  try {
    const { list } = req.body;
    const existingTodo = await TodoModel.findOne({list});
    if (existingTodo) {
      return res.status(400).json({
        status: "failed",
        message: "List already exists"
      });
    }
    const newTodo = await TodoModel.create(req.body); // Create a new todo in the database
    res.status(201).json({
      status: "success",
      data: newTodo
    });
  } catch (error) {
    console.log("Error fetching todos:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}

export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const existingTodo = await TodoModel.findById(id);
    if (!existingTodo) {
      return res.status(404).json({
        status: "failed",
        message: "Todo not found"
      });
    }
    const updatedTodo = await TodoModel.findByIdAndUpdate(id, req.body, {new: true});
    res.status(200).json({
      status: "success",
      data: updatedTodo
    });
  } catch (error) {
    console.log("Error fetching todos:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}

export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const existingTodo = await TodoModel.findById(id);
    if (!existingTodo) {
      return res.status(404).json({
        status: "failed",
        message: "Todo not found"
      });
    }
    await TodoModel.findByIdAndDelete(id);
    res.status(200).json({
      status: "success",
      message: "Todo deleted successfully"
    });
  } catch (error) {
    console.log("Error fetching todos:", error);
    res.status(500).json({
      status: "failed",
      message: "Internal Server Error"
    });
  }
}