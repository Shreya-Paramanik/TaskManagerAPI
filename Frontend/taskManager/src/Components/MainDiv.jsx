import React from 'react'
import './mainDiv.css'
import Statcard from './Statcard'
import TaskList from './TaskList'
import ProjectCard from './ProjectCard'

const MainDiv = ()=> {
  return (
    <div className='mainDiv'>
      <div className='header-div'>
        <div>
          <h1>
        Welcome Back!
        </h1>
        <p>Friday, March 13,2026</p>
        </div>

        <div>
          <button>+ Add Task</button>
          <button>+ Add Task</button>
        </div>
      </div>

      <div className='Stat-div'> 
          <Statcard title={"Completed"}/>
          <Statcard title={"High Priority"}/>
          <Statcard title={"Due This Week"}/>
      </div>

      <div style={{display:'flex'}}>
        <TaskList/>
        <ProjectCard/>
      </div>
      
    </div>
  )
}

export default MainDiv
