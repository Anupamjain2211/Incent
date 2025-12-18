import React from 'react';
import { IoLogoApple } from "react-icons/io";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { BsQrCode } from "react-icons/bs";

const AvailableNow = () => {
  return (
    <>
      <div className="cta-container">
        <div className="status-badge">Available Now</div>
        
        <h1 className="main-title">
            <span className="white-text">Ready to Get</span><br/>
            <span className="gradient-text">Started?</span>
        </h1>
        
        <p className="description">
            Join millions of users who are already experiencing the future of communication. Download Insent today — it's free!
        </p>
        
        <div className="download-buttons">
            <a href="#" className="store-button">
                <span className="store-icon"><IoLogoApple className="app_store_icon"/></span>
                <span className="store-text">
                    <span className="small">Download on</span>
                    <span className="large">App Store</span>
                </span>
            </a>
            
            <a href="#" className="store-button">
                <span className="store-icon"><IoLogoGooglePlaystore className="playstore_icon"/></span>
                <span className="store-text">
                    <span className="small">Get it on</span>
                    <span className="large">Google Play</span>
                </span>
            </a>
        </div>
        
        <div className="qr-section">
            <div className="qr-code">
                <BsQrCode className="qr_img"/>
            </div>
            <div className="qr-text">
                <span className="small">Scan to download</span>
                <span className="large">Point your camera</span>
            </div>
        </div>
    </div>


    
    </>
  )
}

export default AvailableNow
