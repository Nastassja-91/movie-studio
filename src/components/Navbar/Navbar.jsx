
import React from 'react';

import './Navbar.css';
import DarkMode from '../DarkMode/DarkMode';
import Fire from '../../assets/blueflame.png';
import Star from '../../assets/bluestar.png';
import Upcoming from '../../assets/neonclapperboard.png';
import Logo from '../../assets/myLogo.png';

const Navbar = () => {
    return (
        <nav className="navbar" aria-label="Main navigation">

            <img
                className="logo_img"
                src={Logo}
                alt="Movie Studio"
            />

            <div className="navbar_theme">
                <DarkMode />
            </div>

            <div className="navbar_links">
                <a href="#popular">
                    Popular
                    <img
                        src={Fire}
                        alt=""
                        className="navbar_emoji"
                    />
                </a>

                <a href="#top_rated">
                    Top Rated
                    <img
                        src={Star}
                        alt=""
                        className="navbar_emoji"
                    />
                </a>

                <a href="#upcoming">
                    Upcoming
                    <img
                        src={Upcoming}
                        alt=""
                        className="navbar_emoji"
                    />
                </a>
            </div>

        </nav>
    );
};

export default Navbar;
