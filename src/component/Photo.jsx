import './Photo.css'
const Photo = ({ id, title, thumbnailUrl }) => {
    return (
        <div className="movie">
            <h3 className="movie__title">{id}</h3>
            <div>
                <img src={thumbnailUrl} alt={title} title={title} />
                <h3 className="movie__title">{title}</h3>
            </div>
        </div>
    )
}
export default Photo