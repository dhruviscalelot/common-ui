import { useState } from 'react'
import PhoneInputLib from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'

const ReactPhoneInput = PhoneInputLib.default ?? PhoneInputLib

const PhoneInput = () => {
    const [phone, setPhone] = useState('')

    return (
        <div>
            <label>Phone Number</label>
            <ReactPhoneInput
                country={'in'}
                value={phone}
                onChange={(value) => setPhone(value)}
                enableSearch
                placeholder="Enter phone number"
            />
            {phone && <p>Phone: +{phone}</p>}
        </div>
    )
}

export default PhoneInput