function TaskCard({ task }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-5 hover:shadow-xl transition">

      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
        {task.title}
      </h2>

      <p className="text-gray-600 dark:text-gray-400 mt-2">
        {task.description}
      </p>

      <div className="flex justify-between items-center mt-4">

        <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          {task.category}
        </span>

        <span className="text-blue-600 font-bold">
          ${task.reward}
        </span>

      </div>

      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
        View Task
      </button>

    </div>
  );
}

export default TaskCard;