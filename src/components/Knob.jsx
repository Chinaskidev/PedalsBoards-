'use client'
import React, { useState, useEffect, useRef } from 'react';
import './Knob.css';

const Knob = ({ label, min, max, value, onChange }) => {
    const [dragging, setDragging] = useState(false);
    const [localValue, setLocalValue] = useState(value);
    const startY = useRef(0);
    const startVal = useRef(0);

    useEffect(() => {
        setLocalValue(value);
    }, [value]);

    const handleMouseDown = (e) => {
        setDragging(true);
        startY.current = e.clientY;
        startVal.current = localValue;
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

    const handleMouseMove = (e) => {
        const deltaY = startY.current - e.clientY;
        const range = max - min;
        const step = range / 200; // sensitivity
        let newVal = startVal.current + deltaY * step;

        if (newVal < min) newVal = min;
        if (newVal > max) newVal = max;

        setLocalValue(newVal);
        onChange(newVal);
    };

    const handleMouseUp = () => {
        setDragging(false);
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
    };

    // Rotation logic for visual
    const percentage = (localValue - min) / (max - min);
    const rotation = -135 + (percentage * 270); // -135deg to +135deg

    return (
        <div className="knob-group">
            <label>{label}</label>
            <div className="knob-container" onMouseDown={handleMouseDown}>
                <div
                    className="knob-face"
                    style={{ transform: `rotate(${rotation}deg)` }}
                >
                    <div className="knob-marker"></div>
                </div>
            </div>
            <span className="value-display">{Math.round(localValue * 100) / 100}</span>
        </div>
    );
};

export default Knob;
