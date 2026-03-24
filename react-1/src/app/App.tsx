import ProfileCard from '../components/ProfileCard/ProfileCard'
import { profiles } from '../data/profiles'
import './App.css'

function App() {
  return (
    <main className="app">
      <div className="container">
        <section className="section">
          <h1 className="section__title">Profile Kartlari</h1>

          <div className="columns">
            {profiles.map((profile) => (
              <div className="column" key={profile.id}>
                <ProfileCard image={profile.image} name={profile.name} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
