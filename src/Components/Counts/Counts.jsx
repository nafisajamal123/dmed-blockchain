import React, { useEffect, useState } from 'react';
import "./Counts.css";
import { Icon } from '@iconify/react';

const Counts = () => {
    const [counts, setCounts] = useState({
        admins: 1,
        hospitals: 1,
        patients: 1,
        organizations: 1
    });

    useEffect(() => {
        // Function to update the count in localStorage
        const updateCount = (key, initialValue) => {
            let currentValue = parseInt(localStorage.getItem(key), 10) || initialValue;
            currentValue += 0;
            localStorage.setItem(key, currentValue);
            return currentValue;
        };

        setCounts({
            admins: updateCount('admins', 1),
            hospitals: updateCount('hospitals', 1),
            patients: updateCount('patients', 1),
            organizations: updateCount('organizations', 1)
        });
    }, []);

    return (
        <section id="counts" className="counts">
            <div className="container">
                <div className="row">
                    <div className="col-lg-3 col-md-6">

                        <div className="count-box">
                            <div className="icons1">
                                <Icon icon="dashicons:admin-generic" color="white" width="24" height="24"/>
                            </div>
                            <span className='flip'>{counts.admins}</span>
                            <p>Admins</p>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6 mt-5 mt-md-0">
                        <div className="count-box">
                            <div className="icons">
                                <Icon icon="fa-regular:hospital" color="white" width="24" height="24"/>
                            </div>
                            <span className='flip'>{counts.hospitals}</span>
                            <p>Registered Hospitals</p>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6 mt-5 mt-lg-0">
                        <div className="count-box">
                            <div className="icons">
                                <Icon icon="si-glyph:man-doctor" color="white" width="24" height="24"/>
                            </div>
                            <span className='flip'>{counts.patients}</span>
                            <p>Registered Patients</p>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6 mt-5 mt-lg-0">
                        <div className="count-box">
                            <div className="icons">
                                <Icon icon="fa-solid:award" color="white" width="24" height="24"/>
                            </div>
                            <span className='flip'>{counts.organizations}</span>
                            <p>Organizations</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Counts;
