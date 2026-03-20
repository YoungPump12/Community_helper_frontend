import { useEffect, useState } from "react";
import TaskCard from "../components/TaskCard";
import API from "../services/api";

function Home() {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    API.get("tasks/")
      .then(res => {
        setTasks(res.data);
      })
      .catch(err => {
        console.error("Error fetching tasks:", err);
      });
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">
        Available Tasks
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {tasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}

      </div>

    </div>
  );
}

export default Home;