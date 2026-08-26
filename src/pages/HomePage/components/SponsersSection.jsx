import { Container } from "react-bootstrap";
import Sponsor1 from "../../../assets/sponsers/brand-4.png";
import Sponsor2 from "../../../assets/sponsers/brand-5.png";
import Sponsor3 from "../../../assets/sponsers/brand-6.png";
import Sponsor4 from "../../../assets/sponsers/brand-7.png";
import Sponsor5 from "../../../assets/sponsers/brand-8.png";

const SponsersSection = () => {
    return (
        <>
            <Container className="my-5" data-aos="fade-up">
                <div className="sponsor-list d-flex gap-3 p-4 align-items-center sponsor-section">
                        <div>
                            <img src={Sponsor1} alt={Sponsor1} />
                        </div>
                        <div>
                            <img src={Sponsor2} alt={Sponsor2} />
                        </div>
                        <div>
                            <img src={Sponsor3} alt={Sponsor3} />
                        </div>
                        <div>
                            <img src={Sponsor4} alt={Sponsor4} />
                        </div>
                        <div>
                            <img src={Sponsor5} alt={Sponsor5} />
                        </div>
                </div>
            </Container>
        </>
    )
}

export default SponsersSection
