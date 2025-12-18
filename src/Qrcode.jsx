import React from 'react';
import { BsQrCode } from "react-icons/bs";

const Qrcode = () => {
  return (
    <>
      <div className="qr-corner">
        <div className="qr-code">
            <BsQrCode className="qr_img"/>
        </div>
        <div className="qr-text">
            <span className="small">Scan to download</span>
            <span className="large">Get the App</span>
        </div>
    </div>
    </>
  )
}

export default Qrcode
