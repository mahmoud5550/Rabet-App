import Navbar from '../../Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../Footer/Footer';

export default function MainLayout() {
    return (
        <div>
            <Navbar />
            <div className="bg-[rgba(173,231,229,0.66)]">

                <div className="pt-25 pb-0.5 container">
                    <Outlet />
                </div>
            </div>

            <Footer />
        </div>
    )
}
