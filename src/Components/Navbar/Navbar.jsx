import React from 'react'
import { Link } from 'react-router-dom'
import "./Navbar.css"
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices';
import DashboardIcon from '@mui/icons-material/Dashboard';

const Navbar = () => {
    return (
        <>
            <div id="header" className="fixed-top">
                <div className="container d-flex align-items-center">
                    <h1 className="logo me-auto">
                        <Link to="/">
                            D-Med
                        </Link>
                    </h1>

                    <div id="navbar" className="navbar order-last order-lg-0">
                        <ul>
                            <li>
                                <HomeIcon/>
                                <Link to="/">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <InfoIcon/>
                                <Link to="/about" className="nav-link scrollto">
                                    About
                                </Link>
                            </li>
                            <li>
                                <MiscellaneousServicesIcon/>
                                <Link to="/services" className="nav-link scrollto">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <DashboardIcon/>
                                <Link to="/dashboard" className="nav-link scrollto">
                                    Dashboard
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar
