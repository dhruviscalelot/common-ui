import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import DatePicker from './common/DatePicker/DatePicker'
import CountryStateCity from './common/CountryStateCity/CountryStateCity'
import PhoneInput from './common/PhoneInput/PhoneInput'
import DemoDropdown from './common/Dropdown/DemoDropdown'
import AgGridTable from './common/AgGridTable/AgGridTable'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <DatePicker />
      <CountryStateCity />
      <PhoneInput />
      <DemoDropdown />
      <AgGridTable />
    </>
  )
}

export default App
