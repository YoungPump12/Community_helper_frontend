import { useState } from "react";
import API from "../services/api";

function CreateTask() {

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    reward: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    API.post("tasks/", form)
      .then(() => {
        alert("Task created successfully!");
        setForm({
          title: "",
          description: "",
          category: "",
          reward: ""
        });
      })
      .catch(err => {
        console.error(err);
        alert("Error creating task");
      });
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">

      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
        Post a Task
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="title"
          placeholder="Task title"
          value={form.title}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <textarea
          name="description"
          placeholder="Task description"
          value={form.description}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          name="category"
          placeholder="Category (Tech, Design...)"
          value={form.category}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          name="reward"
          placeholder="Reward amount"
          value={form.reward}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Create Task
        </button>

      </form>

    </div>
  );
}

export default CreateTask;