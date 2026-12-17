import './App.css'

export default function App() {
  return (
    <main>
      <h1>Search Autocomplete</h1>
      <label htmlFor="city">Search for a city</label>
      <input id="city" type="search" list="cities" placeholder="Try Mumbai" />
      <datalist id="cities">
        <option value="Bengaluru" />
        <option value="Chennai" />
        <option value="Delhi" />
        <option value="Hyderabad" />
        <option value="Kolkata" />
        <option value="Mumbai" />
        <option value="Mysuru" />
        <option value="Pune" />
      </datalist>
    </main>
  )
}
