import React from 'react'
import NpmExampleContext from './components/NpmExampleContext'
import NpmListStudent from './components/NpmListStudent'
export default function NpmApp() {
return (
    <div className='container border'>
        <h1>React Hook - Demo [Nguyễn Phi Mạnh]</h1>
        <hr/>

        <NpmListStudent  />
        <NpmExampleContext  />
    </div>
  )
}
