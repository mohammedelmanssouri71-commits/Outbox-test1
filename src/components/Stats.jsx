

export default function Stats({number, title}) {
    return (
        <div className="stat-item">
            <span className="stat-number">{number}</span>
            <p className="stat-title">{title}</p>
        </div>
    )
}