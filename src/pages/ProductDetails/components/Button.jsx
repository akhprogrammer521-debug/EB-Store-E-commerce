const Button = ({ value, onClick, disabled = false, type = "button" }) => {
    return (
        <>
            <button className="card-btn" onClick={onClick} disabled={disabled} type={type}>{value}</button>
        </>
    )
}

export default Button
