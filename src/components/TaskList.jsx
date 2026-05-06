import React from 'react'
import { useSelector } from 'react-redux'
import TaskItem from './TaskItem'

function TaskList() {
    const {items,filters} = useSelector(state => state.tasks)

    //eh 3 line smjniya ne
    const filtered = filters ==="completed" 
    ? items.filter(task => task.completed) 
    :items;
    console.log(items ,"items")
  return (
    <div>
      <ul className='task-list'>
      {/* {items.map(task =>(
            <TaskItem key={task.id}   task={task}/>
         ))} */}
         {filtered.map(task =>(
            <TaskItem key={task.id}   task={task}/>
         ))}
      </ul>
    </div>
  )
}

export default TaskList
