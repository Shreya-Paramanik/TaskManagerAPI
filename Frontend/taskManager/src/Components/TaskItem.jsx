import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'

const TaskItem = ()=> {
  return (
    <div className='d-flex align-items-center justify-content-between border rounded p-3 mb-3'>
        <div className='d-flex align-items-start'>
            <input type='checkbox' className='form-check-inmput mt-1'/>

            <div>
                <h6 className='mb-1 mx-2'>Task 1</h6>
                <div className='d-flex gap-2'>
                    <span className='badge bg-light text-dark border'>
                        #tag
                    </span>
                </div>
            </div>
        </div>

        <div>
            <span className='px-2 py-1 rounded' style={{fontSize:"12px"}}>
                Priority
            </span>
        </div>

        <div className='d-flex align-items-center gap-3'>
            <span className='text-muted'>
                <img src='profile' alt='profile picture'></img>
            </span>
        </div>
        
    </div>
  )
}

export default TaskItem;
