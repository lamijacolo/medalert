/** The background colour stays visible while the photo loads or if there is no internet. */
export default function Photo({ photo, className = '' }) {
  return <img src={photo.src} alt={photo.alt} className={`bg-lilac object-cover ${className}`} />;
}
