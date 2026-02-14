
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import * as Tone from 'tone';

const AudioContext = createContext(null);

export const useAudio = () => useContext(AudioContext);

export const AudioProvider = ({ children }) => {
    const [isReady, setIsReady] = useState(false);
    const [volume, setVolume] = useState(0); // For visualizing input/output

    // Nodes Refs
    const inputNode = useRef(null);
    const distortionNode = useRef(null);
    const delayNode = useRef(null);
    const reverbNode = useRef(null);
    const looperNode = useRef(null); // Determine later if Tone.Recorder or custom

    useEffect(() => {
        // Init Tone.js Nodes on mount (suspended)

        // 1. Distortion
        distortionNode.current = new Tone.Distortion(0).toDestination();

        // 2. Delay
        delayNode.current = new Tone.FeedbackDelay("8n", 0.5).connect(distortionNode.current); // Wait, chain is backwards? No.

        // Let's build the chain correctly: Input -> Distortion -> Delay -> Reverb -> Master

        const dist = new Tone.Distortion(0);
        const delay = new Tone.FeedbackDelay(0.3, 0.4);
        const reverb = new Tone.Reverb(3);

        // Chain
        // Input will connect to 'dist'
        dist.connect(delay);
        delay.connect(reverb);
        reverb.toDestination();

        distortionNode.current = dist;
        delayNode.current = delay;
        reverbNode.current = reverb;

        return () => {
            dist.dispose();
            delay.dispose();
            reverb.dispose();
        };
    }, []);

    const startAudio = async () => {
        await Tone.start();
        setIsReady(true);

        // Input (Mic)
        try {
            const mic = new Tone.UserMedia();
            await mic.open();
            if (distortionNode.current) mic.connect(distortionNode.current);
            inputNode.current = mic;
        } catch (e) {
            console.error("Mic Error", e);
        }
    };

    const value = {
        isReady,
        startAudio,
        nodes: {
            distortion: distortionNode,
            delay: delayNode,
            reverb: reverbNode
        }
    };

    return (
        <AudioContext.Provider value={value}>
            {children}
        </AudioContext.Provider>
    );
};
