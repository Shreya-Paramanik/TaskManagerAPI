import React from 'react'
import MainDiv from './MainDiv'
import SidePanel from './SidePanel'



const LandPage = ()=> {
  return (
    <div style={{height:'100vh',width:'100vw',display:'flex'}}>
     <SidePanel/> 
     <MainDiv/>
    </div>
  )
}

export default LandPage;
