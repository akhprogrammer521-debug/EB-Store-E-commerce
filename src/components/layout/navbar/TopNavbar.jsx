const TopNavbar = ({ hrefValue, icon, title }) => {
    return (
        <>
            <a href={hrefValue} className="top-bar d-flex align-items-center">
                <span>{icon}</span><span>{title}</span>
            </a>
        </>
    )
}

export default TopNavbar
