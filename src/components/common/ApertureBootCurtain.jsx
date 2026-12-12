import React, { useState, useEffect, useRef } from 'react';

export default function ApertureBootCurtain({ isVisible, onBootComplete }) {
  const [counter, setCounter] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const intervalRef = useRef(null);

  const onBootCompleteRef = useRef(onBootComplete);
  useEffect(() => {
    onBootCompleteRef.current = onBootComplete;
  }, [onBootComplete]);

  useEffect(() => {
    if (!isVisible) return;
    let count = 0;
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      count += Math.floor(Math.random() * 8) + 4;
      if (count >= 100) {
        count = 100;
        setCounter(100);
        clearInterval(intervalRef.current);

        setTimeout(() => {
          setIsFading(true);
          setTimeout(() => {
            if (onBootCompleteRef.current) onBootCompleteRef.current();
          }, 350);
        }, 220);
      } else {
        setCounter(count);
      }
    }, 32);

    return () => clearInterval(intervalRef.current);
  }, [isVisible]);

  if (!isVisible && !isFading) return null;

  return (
    <div className={`aperture-boot-curtain ${isFading ? 'boot-complete' : ''}`} aria-hidden="true">
      <div className="aperture-iris-wrap">
        <div className="aperture-ring ring-outer"></div>
        <div 
          className="aperture-ring" 
          style={{ 
            transform: `rotate(${counter * 3.6}deg) scale(${1 + counter / 500})` 
          }}
        ></div>
        <span className="aperture-counter-val">
          {counter < 10 ? `0${counter}` : counter}
        </span>
      </div>
      <span className="aperture-label">HABLADIRECTO // LEISTER ESTATE</span>
      <span className="aperture-subline">Calibrating Continuity Architecture (220ms Deceleration)</span>
    </div>
  );
}
