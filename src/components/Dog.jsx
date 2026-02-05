import { Canvas } from '@react-three/fiber'
import React from 'react'
import Scene from './Scene'

const Dog = () => {
  return (
    <Canvas id='canvas-elem' style={{height:'100vh',width:'100vw',position:'fixed',top:0,left:0,}}>
      <Scene/>
    </Canvas>
  )
}

export default Dog
