import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import TaskItem from './TaskItem';

const TaskList = ()=> {
  return (
        <div className="card mt-3 mx-5 h-50" style={{width: '50rem'}}>
        <div class="card-header">
          <h5>  Tasks For Today</h5>
        </div>
            <TaskItem/>
        </div>

  )
}

export default TaskList;
