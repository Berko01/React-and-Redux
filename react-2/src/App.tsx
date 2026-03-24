import { useState } from 'react'
import './App.css'
import AnimalCard from './components/AnimalCard'
import type { Animal } from './types/animal'
import { animalData } from './data/animalData'

function App() {
  const [animals, setAnimals] = useState<Animal[]>([])

  const handleAddAnimal = () => {
    if (animals.length >= animalData.length) return

    setAnimals((prevAnimals) => [...prevAnimals, animalData[prevAnimals.length]])
  }

  return (
    <main className="app container">
      <section className="section">
        <div className="column controls-column">
          <button className="card-button" type="button" onClick={handleAddAnimal}>
            Add Animal
          </button>
        </div>

        <div className="column animals-column">
          <div className="animal-grid">
            {animals.map((animal) => (
              <AnimalCard key={animal.id} name={animal.name} image={animal.image} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
