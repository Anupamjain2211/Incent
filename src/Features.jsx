import React from 'react';
import { FaUserFriends } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa";
import { FaSyncAlt } from "react-icons/fa";
import { FaGift } from "react-icons/fa";
import { FaClipboardList } from "react-icons/fa";
import { FaPlayCircle } from "react-icons/fa";

const Features = () => {
  return (
    <>
      <div className="hero-section">
        <div className="features-badge">Features</div>
        
        <h1 className="hero-title">
            <span className="white-text">Everything You Need,</span>
            <span className="gradient-text">Nothing You Don't</span>
        </h1>
        
        <p className="hero-description">
            Packed with powerful features designed to make your communication experience smoother, faster, and more secure than ever before.
        </p>
    </div>


    <div className="features-container">
        <div className="features-grid">
            <div className="feature-card">
                <div className="feature-icon icon-cyan">
                    <FaUserFriends />
                </div>
                <h3 className="feature-title">Refer & Earn</h3>
                <p className="feature-description">
                    Invite your friends to join us and earn exciting rewards every time they sign up and start using the platform.
                </p>
            </div>

            <div className="feature-card">
                <div className="feature-icon icon-purple">
                    <FaUserPlus />
                </div>
                <h3 className="feature-title">Invite Friends</h3>
                <p className="feature-description">
                    Invite your friends to join our platform and let both of you enjoy exclusive benefits, rewards, and a better experience together.
                </p>
            </div>

            <div className="feature-card">
                <div className="feature-icon icon-green">
                    <FaSyncAlt />
                </div>
                <h3 className="feature-title">Bonus Wheel</h3>
                <p className="feature-description">
                    Spin the bonus wheel for a chance to win exciting rewards, exclusive bonuses, and surprises that make every spin worth it.
                </p>
            </div>

            <div className="feature-card">
                <div className="feature-icon icon-orange">
                    <FaGift />
                </div>
                <h3 className="feature-title">Exclusive Offers</h3>
                <p className="feature-description">
                    Enjoy access to exclusive offers and unlock special deals personalized to give you maximum value and rewards.
                </p>
            </div>

            <div className="feature-card">
                <div className="feature-icon icon-pink">
                    <FaClipboardList />
                </div>
                <h3 className="feature-title">Complete Survey</h3>
                <p className="feature-description">
                    Complete surveys easily, express your views, and unlock exciting rewards for every successful response.
                </p>
            </div>

            <div className="feature-card">
                <div className="feature-icon icon-blue">
                    <FaPlayCircle />
                </div>
                <h3 className="feature-title">Watch Video</h3>
                <p className="feature-description">
                    Watch short videos, stay entertained, and earn reward points for every video you complete successfully.
                </p>
            </div>
        </div>
    </div>
    </>
  )
}

export default Features
