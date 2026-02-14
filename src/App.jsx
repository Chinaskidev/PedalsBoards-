
import React, { useState } from 'react';
import { AudioProvider, useAudio } from './context/AudioContext';
import Pedal from './components/Pedal';
import Knob from './components/Knob';
import './App.css';

const Pedalboard = () => {
    const { isReady, startAudio, nodes } = useAudio();
    const [distBypass, setDistBypass] = useState(false);
    const [delayBypass, setDelayBypass] = useState(false);
    const [reverbBypass, setReverbBypass] = useState(false);

    // Knob States
    const [drive, setDrive] = useState(0);
    const [delayTime, setDelayTime] = useState(0.3);
    const [feedback, setFeedback] = useState(0.4);
    const [reverbDecay, setReverbDecay] = useState(3);

    const handleDriveChange = (val) => {
        setDrive(val);
        if (nodes.distortion.current) nodes.distortion.current.distortion = val;
    };

    const handleDelayTimeChange = (val) => {
        setDelayTime(val);
        if (nodes.delay.current) nodes.delay.current.delayTime.value = val;
    };

    const handleFeedbackChange = (val) => {
        setFeedback(val);
        if (nodes.delay.current) nodes.delay.current.feedback.value = val;
    };

    const handleReverbDecayChange = (val) => {
        setReverbDecay(val);
        if (nodes.reverb.current) nodes.reverb.current.decay = val;
    };

    if (!isReady) {
        return (
            <div className="start-screen">
                <h1>VIRTUAL SHOEGAZE</h1>
                <button onClick={startAudio}>ENTER THE VOID (Start Audio)</button>
            </div>
        );
    }

    return (
        <div className="pedalboard">
            {/* Distortion */}
            <Pedal
                title="FUZZ WALL"
                color="#a02c2c"
                active={!distBypass}
                onBypass={() => {
                    setDistBypass(!distBypass);
                    if (nodes.distortion.current) nodes.distortion.current.wet.value = !distBypass ? 0 : 1;
                }}
            >
                <Knob label="DRIVE" min={0} max={10} value={drive} onChange={handleDriveChange} />
                <Knob label="TONE" min={100} max={5000} value={3000} onChange={() => { }} />
            </Pedal>

            {/* Delay */}
            <Pedal
                title="ECHO HAZE"
                color="#2c8fa0"
                active={!delayBypass}
                onBypass={() => {
                    setDelayBypass(!delayBypass);
                    if (nodes.delay.current) nodes.delay.current.wet.value = !delayBypass ? 0 : 0.5; // Mix 50%
                }}
            >
                <Knob label="TIME" min={0} max={1} value={delayTime} onChange={handleDelayTimeChange} />
                <Knob label="F.BACK" min={0} max={0.9} value={feedback} onChange={handleFeedbackChange} />
            </Pedal>

            {/* Reverb */}
            <Pedal
                title="ETHEREAL"
                color="#562ca0"
                active={!reverbBypass}
                onBypass={() => {
                    setReverbBypass(!reverbBypass);
                    if (nodes.reverb.current) nodes.reverb.current.wet.value = !reverbBypass ? 0 : 1;
                }}
            >
                <Knob label="DECAY" min={0.1} max={10} value={reverbDecay} onChange={handleReverbDecayChange} />
                <Knob label="MIX" min={0} max={1} value={0.5} onChange={(val) => {
                    if (nodes.reverb.current) nodes.reverb.current.wet.value = val;
                }} />
            </Pedal>
        </div>
    );
};

const App = () => (
    <AudioProvider>
        <Pedalboard />
    </AudioProvider>
);

export default App;
