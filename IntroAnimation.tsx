
import React from 'react';

const IntroAnimation: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden">
      <style>
        {`
          @keyframes fz-netflix {
            0% {
              transform: scale(0.5);
              filter: blur(10px);
              opacity: 0;
            }
            20% {
              transform: scale(1.1);
              filter: blur(0);
              opacity: 1;
            }
            40% {
              transform: scale(1);
            }
            85% {
              transform: scale(25);
              opacity: 1;
            }
            100% {
              transform: scale(40);
              opacity: 0;
            }
          }

          @keyframes line-glow {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 1; }
          }

          .netflix-text {
            font-family: 'Cairo', sans-serif;
            font-size: 15vw;
            font-weight: 900;
            color: transparent;
            background: linear-gradient(to bottom, #3b82f6, #1d4ed8, #1e3a8a);
            -webkit-background-clip: text;
            background-clip: text;
            letter-spacing: -1vw;
            animation: fz-netflix 3.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
            position: relative;
            text-shadow: 0 0 50px rgba(37, 99, 235, 0.5);
          }

          .streak {
            position: absolute;
            width: 2px;
            height: 100vh;
            background: linear-gradient(to bottom, transparent, #3b82f6, transparent);
            animation: line-glow 1s infinite;
          }
        `}
      </style>

      {/* Light Streaks background */}
      <div className="absolute inset-0 opacity-20">
        <div className="streak" style={{ left: '20%', animationDelay: '0.1s' }}></div>
        <div className="streak" style={{ left: '40%', animationDelay: '0.3s' }}></div>
        <div className="streak" style={{ left: '60%', animationDelay: '0.2s' }}></div>
        <div className="streak" style={{ left: '80%', animationDelay: '0.4s' }}></div>
      </div>

      <div className="netflix-text">
        FZ
      </div>
    </div>
  );
};

export default IntroAnimation;
