import { useState } from 'react'
import { CountrySelect, StateSelect, CitySelect } from 'react-country-state-city'
import 'react-country-state-city/dist/react-country-state-city.css'


const CountryStateCity = () => {
    const [country, setCountry] = useState(null)
    const [state, setState] = useState(null)
    const [city, setCity] = useState(null)

    return (
        <div>
            <div>
                <label>Country</label>
                <CountrySelect
                    onChange={(e) => {
                        setCountry(e)
                        setState(null)
                        setCity(null)
                    }}
                    placeHolder="Select Country"
                />
            </div>

            <div>
                <label>State</label>
                <StateSelect
                    key={country?.id ?? 'no-country'}
                    countryid={country?.id || 0}
                    onChange={(e) => {
                        setState(e)
                        setCity(null)
                    }}
                    placeHolder="Select State"
                />
            </div>

            <div>
                <label>City</label>
                <CitySelect
                    key={`${country?.id ?? 'no-country'}-${state?.id ?? 'no-state'}`}
                    countryid={country?.id || 0}
                    stateid={state?.id || 0}
                    onChange={(e) => setCity(e)}
                    placeHolder="Select City"
                />
            </div>

            {(country || state || city) && (
                <div>
                    <p>Country: {country?.name || '-'}</p>
                    <p>State: {state?.name || '-'}</p>
                    <p>City: {city?.name || '-'}</p>
                </div>
            )}
        </div>
    )
}

export default CountryStateCity