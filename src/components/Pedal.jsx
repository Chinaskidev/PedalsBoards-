
import React from 'react';
import './Pedal.css'; // Just use existing style transfer for now or new CSS module

const Pedal = ({ title, color, children, active, onBypass }) => {
    const style = {
        background: color || '#333',
        borderColor: active ? color : '#555',
    };

    return (
        <div className={`pedal ${active ? 'active' : ''}`} style={style}>
            <h2>{title}</h2>
            <div className="controls">
                {children}
            </div>
            <div
                className="footswitch"
                onClick={onBypass}
            ></div>
            <div className={`led ${active ? 'on' : 'off'}`}></div>
        </div>
    );
};

export default Pedal;
