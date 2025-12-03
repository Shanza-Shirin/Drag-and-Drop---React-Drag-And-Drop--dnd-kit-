import React from 'react'
import './Column.css'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import Task from '../Task/Task'   // <-- Add this import

const Column = ({ tasks }) => {
  return (
    <div className='Column'>
      <SortableContext 
        items={tasks.map(task => task.id)}
        strategy={verticalListSortingStrategy}
      >
        {tasks.map((task) => (
          <Task 
            id={task.id} 
            title={task.title} 
            key={task.id} 
          />
        ))}
      </SortableContext>
    </div>
  )
}

export default Column
