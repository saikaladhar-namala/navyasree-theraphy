import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const ServiceHeader = () => {

    const homeNavigate = useNavigate();

    const usertokenData = localStorage.getItem("tokenData");
    const parsedTokenData = JSON.parse(usertokenData);

    const expiresIn = localStorage.getItem("expiresIn");;
    const expirationTime = new Date(parsedTokenData?.iat * 1000 + expiresIn * 1000);

    const [timeLeft, setTimeLeft] = useState(calculateRemainingTime(expirationTime));


    useEffect(() => {
        var timer = setInterval(() => {
            setTimeLeft(calculateRemainingTime(expirationTime));
        }, 1000);

        return function cleanup() {
            clearInterval(timer);
        }
    });

    function calculateRemainingTime(expirationTime) {
        const now = new Date().getTime();
        const timeDiff = expirationTime - now;

        if (timeDiff <= 0) return "Session expired";

        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

        return `${minutes}m ${seconds}s`;
    }


    const logOut = () => {
        Swal.fire({
            title: "Do you want to Log Out ?",
            showDenyButton: true,
            confirmButtonText: "Yes",
            denyButtonText: `No`
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.clear();
                homeNavigate("/");
            }
        });
    }

    return (
        <div>
            <nav>
                <div>
                    <span className="main-title-text">Navyasree Speech Therapy & Child Development Center</span>
                </div>
                <div className="navbar-links-container">
                    <span>{parsedTokenData?.sub}</span>
                    <span className="time-left-red">{timeLeft}</span>
                    <button className="primary-button" onClick={logOut}>Sign Out</button>
                </div>
            </nav>
        </div>
    )
}

export default ServiceHeader;
