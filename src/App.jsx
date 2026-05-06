import AddTask from "./components/AddTask";
import FilterTask from "./components/FilterTask";
import TaskList from "./components/TaskList";


function App() {
  return (
    <>
      <h1>Task Manager</h1>
      <AddTask/>
      <FilterTask/>
      <TaskList/>
     
    </>
  )
}

export default App;
