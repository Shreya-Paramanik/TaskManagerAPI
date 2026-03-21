import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

const Statcard = ({title})=> {
  return (
        <div class="card w-25 mt-4 mx-auto">
        <div class="card-body">
            <p class="card-title">{title}</p>
            <h3>28</h3>
            
        </div>
        </div>
  )
}

export default Statcard;
