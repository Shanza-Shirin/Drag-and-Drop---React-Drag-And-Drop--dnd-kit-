import React, { useState } from 'react';
import './App.css';
import {
  closestCorners,
  DndContext,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';

import Column from './components/Column/Column';
import Input from './components/input/Input';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "add tests to homepage" },
    { id: 2, title: "fix styling in about section" },
    { id: 3, title: "learn how to center a div" },
  ]);

  const addTask = (title) => {
    setTasks((tasks) => [
      ...tasks,
      { id: tasks.length + 1, title }
    ]);
  };

  const getTaskPos = (id) => tasks.findIndex((task) => task.id === id);

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    if (active.id === over.id) return;

    setTasks((tasks) => {
      const originalPos = getTaskPos(active.id);
      const newPos = getTaskPos(over.id);

      return arrayMove(tasks, originalPos, newPos);
    });
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <div className='App'>
      <h1>My Tasks</h1>

      <DndContext
        sensors={sensors}
        onDragEnd={handleDragEnd}
        collisionDetection={closestCorners}
      >
        <Column tasks={tasks} />
        <Input onSubmit={addTask} />
      </DndContext>
    </div>
  );
}

export default App;