import { useState } from 'react'
import { Dropdown } from 'primereact/dropdown'

const options = [
    { name: 'Electronics', code: 'ELC' },
    { name: 'Clothing', code: 'CLT' },
    { name: 'Footwear', code: 'FTW' },
    { name: 'Home Appliances', code: 'HAP' },
    { name: 'Furniture', code: 'FRN' },
]

const DemoDropdown = () => {
    const [selectedOption, setSelectedOption] = useState(null)

    return (
       <>
        <br/>
        <div>
            <label htmlFor="demo_dropdown">Select Product</label>
            <Dropdown
                inputId="demo_dropdown"
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.value)}
                options={options}
                optionLabel="name"
                placeholder="Select a Product"
                className="w-full"
            />
            {selectedOption && <p>Selected: {selectedOption.name}</p>}
        </div>
       </>
    )
}

export default DemoDropdown