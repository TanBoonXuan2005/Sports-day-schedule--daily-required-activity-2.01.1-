import './App.css'

function App() {
  return (
    <>
      <EventHeader />
      <EventLocation />
      <EventList />
      <EventFooter />
    </>
  )
}

function EventHeader() {
  return (
    <h1>🏟️ Sports Day Schedule</h1>
  )
} 

function EventLocation() {
  return (
    <>
      <h2>📍 Location</h2>
      <p>Main Stadium, City Sports Complex</p>
    </>
  )
} 

function EventList() {
  return (
    <>  
      <ul>
        <li>100m Sprint - 9:00 AM</li>
        <li>Long Jump - 10:00 AM</li>
        <li>Relay Race - 11:00 AM</li>
      </ul>
    </>
  )
} 

function EventFooter() {
  return (
    <p>🎉 See you there! Don't forget your water bottle 💧</p>
  )
} 

export default App
