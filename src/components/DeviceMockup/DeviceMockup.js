import React from 'react';
import './DeviceMockup.css';

export const DeviceMockup = ({ image, alt, type = 'laptop' }) => {
    return (
        <div className={`device-mockup ${type}`}>
            <div className="device-frame">
                <div className="device-screen">
                    <img src={image} alt={alt} />
                </div>
            </div>
            <div className="device-base"></div>
        </div>
    );
};
