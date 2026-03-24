import { useState } from 'react'

import './AnimalCard.css'
import heartIcon from '../svg/heart.svg'

interface AnimalCardProps {
  name: string
  image: string
}

const MAX_CLICKS = 10
const HEART_BASE_SIZE = 10
const HEART_GROWTH_PER_CLICK = 10

function AnimalCard({ name, image }: AnimalCardProps) {
  const [clicks, setClicks] = useState<number>(0)

  const handleClick = () => {
    setClicks((prev) => Math.min(prev + 1, MAX_CLICKS))
  }

  const heartSize = `${HEART_BASE_SIZE + HEART_GROWTH_PER_CLICK * clicks}px`

  return (
    <article className="animal-card">
      <div className="animal-card-media">
        <img className="animal-card-image" src={image} alt={name} />
        <button className="heart-button" type="button" onClick={handleClick} aria-label="Like">
          <img className="heart" src={heartIcon} alt="heart" style={{ width: heartSize }} />
        </button>
      </div>
      <p className="animal-card-name">{name}</p>
    </article>
  )
}

export default AnimalCard
