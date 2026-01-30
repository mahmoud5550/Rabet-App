import Navbar from '../../Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../Footer/Footer';

export default function MainLayout() {
    return (
        <div>
            <Navbar />
            <div className="">

                <div className="pt-25 pb-0.5 container">
                    <Outlet />
                </div>
            </div>

            <Footer />
        </div>
    )
}
