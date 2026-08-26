const BannerNavbar = ({ hrefValue, icon, title, counter }) => {
    return (
        <>
            <a href={hrefValue} className="banner-bar d-flex gap-2">
                <div className="d-flex align-items-center">
                    <span className="logo-banner">{icon}</span>
                    <small className="circle-counter rounded-circle">{counter}</small>
                </div>
                <span className="title-banner">{title}</span>
            </a>
        </>
    )
}

export default BannerNavbar
