const TestCard = ({ image, name, desc }) => {
    return (
        <>
            <div className="border rounded-3 p-3" data-aos="zoom-in">
                <div className="title test-card-title d-flex align-items-center gap-5">
                    <div className="image-test rounded-circle">
                        <img src={image} alt={image} className="img-test" />
                    </div>
                    <div className="name-test">
                        <p>{name}</p>
                    </div>
                </div>
                <div className="desc-title my-3 fs-6 fw- rounded-3 p-2">
                    <p className="desc-test">{desc}</p>
                </div>
            </div>
        </>
    )
}

export default TestCard
