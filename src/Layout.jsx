import Footer from './components/layout/footer/Footer';
import Header from "./components/layout/navbar/Header";
const PageLayout = ({ children }) => {
    return (
        <>
            <Header />
            <div>
                {children}
            </div>
            <Footer />
        </>
    )
}

export default PageLayout