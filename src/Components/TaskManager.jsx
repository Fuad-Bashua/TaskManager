import React from 'react'
import { useState } from 'react'
// when we click on add task we want it open allow us to input a task



export const TaskManager = () => {
    const [addTask, setAddTask] = useState(false)
  return (
    <section className='taskManager'>
    <div className='taskManager-container'>
        <div className='taskManager-content'>
            <div className="TMApp">
                <h1>Task Manager</h1>
                <div className='TMsubtext'>
                    <h4 className='subtxtb'>Stay Organized and productive</h4>
                </div>
            </div>
              <div className="AddNewTask-wrapper">
                <button onClick={() => setAddTask(true)} className='AddNewTask'>+ Add New Task</button>
                <div className='inputcontainer'>
                { addTask && <input type="text" placeholder='Task title' className='tasktitle'/>}
                { addTask && <input type="text" placeholder='Description (Optional)...' className='desc'/>}
                </div>
              </div>
              <div className='taskBar-container'>
                    <nav className='taskBar'>
                        <div className='task'>
                            <ul>
                                <li><button>All Tasks</button></li>
                                <li><button>Active</button></li>
                                <li><button>Completed</button></li>
                            </ul>
                        </div>
                    </nav>
                </div>    
        </div>
    </div>
    </section>
  )
}
