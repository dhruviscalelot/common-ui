import React, { useState } from 'react'
import { Calendar } from "primereact/calendar";

const DatePicker = () => {
    const [date, setDate] = useState(null);

    return (
        <>
            <Calendar
                id="pickup_date"
                name="date"
                value={date}
                onChange={(e) => setDate(e.value)}
                minDate={new Date()}
                dateFormat="dd/mm/yy"
                placeholder="Select Date"
                showIcon
                iconPos="input"
                // showButtonBar
                className="w-full"
                inputClassName="input"
            />
        </>
    )
}

export default DatePicker