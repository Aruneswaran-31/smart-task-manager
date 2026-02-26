import { useEffect, useState } from "react";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

function TaskList({ user }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const querySnapshot = await getDocs(collection(db, "tasks"));
    const data = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setTasks(data.filter(t => t.uid === user.uid));
  };

  const deleteTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
    loadTasks();
  };

  return (
    <div>
      {tasks.map(task => (
        <div key={task.id} className="card">
          <h4>{task.title}</h4>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;