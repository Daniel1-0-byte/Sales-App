import { useState } from 'react'
import { Logo, View, New, Reports,Admin, Settings, Help } from './assets/Icons'
import Navbar, { NavbarItem } from './components/Navbar'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Navbar>
          <NavbarItem icon={<New/>} text="New" active/>
          <NavbarItem icon={<View/>} text="View"/>
          <NavbarItem icon={<Reports/>} text="Reports"/>
          <NavbarItem icon={<Admin/>} text="Admin" alert/>
          <hr className='my-2 text-(--secondary-color)'/>
          <NavbarItem icon={<Settings/>} text="Settings"/>
          <NavbarItem icon={<Help/>} text="Help"/>
        </Navbar>
      </div>
    </>
  )
}

export default App
