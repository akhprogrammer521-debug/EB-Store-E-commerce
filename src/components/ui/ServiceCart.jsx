const ServiceCart = ({image , title , desc}) => {
  return (
    <>
        <div className="service-cart d-flex gap-3 align-items-center" data-aos="fade-up">
            <div className="service-image">
                <img src={image} alt="" />
            </div>
            <div className="service-content">
                <p className="service-title fw-bold">{title}</p>
                <p className="service-desc">{desc}</p>
            </div>
        </div>
    </>
  ) 
}

export default ServiceCart
