import './ProfileCard.css'

interface ProfileCardProps {
  image: string
  name: string
}

function ProfileCard({ image, name }: ProfileCardProps) {
  return (
    <article className="profile-card">
      <img className="profile-card__image" src={image} alt={name} />
      <h3 className="profile-card__name">{name}</h3>
    </article>
  )
}

export default ProfileCard
