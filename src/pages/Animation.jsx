import React, { useState, useEffect, useCallback } from 'react';
import basketball from '../img/basketball.png';
import football from '../img/football.png';
import volleyball from '../img/volleyball.png';
import human from '../img/human.png';
import cartoon from '../img/cartoon.png';
import logo from '../img/logo.png';
// 💥 นำเข้าไฟล์พื้นหลังสนาม (field background) จากตำแหน่งเดียวกับรูปภาพอื่นๆ
import fieldBackground from '../img/background.jpg'; 

// Constants from the first code block (Logic)
const FIELD_WIDTH = 800; // From first snippet
const FIELD_HEIGHT = 400; // From first snippet
const BALL_DIAMETER = 150; // From first snippet (ballSize)
const VELOCITY_X = 5; // From first snippet (speedX)
const VELOCITY_Y = 5; // From first snippet (speedY)

const MAX_X = FIELD_WIDTH - BALL_DIAMETER;
const MAX_Y = FIELD_HEIGHT - BALL_DIAMETER;

const picMap = {
    'none': null,
    'basketball': basketball,
    'football': football,
    'volleyball': volleyball,
    'human': human,
    'cartoon': cartoon,
    'logo': logo
};

const buttonNames = [
    'none',      // 0
    'basketball', // 1
    'football',   // 2
    'volleyball', // 3
    'human',      // 4
    'cartoon',    // 5
    'logo'        // 6
];

const getButtonClass = (ballName, currentSelected) => {
    if (ballName === currentSelected) {
        return ballName === 'none' ? 'btn btn-secondary active' : 'btn btn-primary active';
    } else {
        return ballName === 'none' ? 'btn btn-outline-secondary' : 'btn btn-outline-primary';
    }
};

const Animation = () => {
    const [ballPosition, setBallPosition] = useState({ x: 0, y: 0 });
    const [running, setRunning] = useState(false); 
    const [goRight, setGoRight] = useState(true);
    const [goDown, setGoDown] = useState(true);
    const [currentName, setCurrentName] = useState('none'); 

    const move = useCallback(() => {
        setBallPosition((prev) => {
            let newX = prev.x;
            let newY = prev.y;

            if (goRight) {
                newX += VELOCITY_X;
                if (newX >= MAX_X) setGoRight(false);
            } else {
                newX -= VELOCITY_X;
                if (newX <= 0) setGoRight(true);
            }
            newX = Math.max(0, Math.min(newX, MAX_X));
            
            if (goDown) {
                newY += VELOCITY_Y;
                if (newY >= MAX_Y) setGoDown(false);
            } else {
                newY -= VELOCITY_Y;
                if (newY <= 0) setGoDown(true);
            }
            newY = Math.max(0, Math.min(newY, MAX_Y));

            return { x: newX, y: newY };
        });
    }, [goRight, goDown]); 

    useEffect(() => {
        let timer;
        if (running) {
            timer = setInterval(move, 25);
        }
        return () => clearInterval(timer);
    }, [running, move]); 

    const toggleRun = () => {
        setRunning((prev) => !prev);
    };

    const handleBallSelection = (ballName) => {
        if (currentName === ballName) return; 
        setCurrentName(ballName);
    };

    const getBallStyle = useCallback(() => {
        const imagePath = picMap[currentName];
        const isImage = currentName !== 'none';
        let backgroundSize = 'cover'; 
        let backgroundColor = isImage ? 'transparent' : 'aliceblue'; 

        if (currentName === 'basketball' || currentName === 'football' || currentName === 'volleyball') {
            backgroundSize = '140%'; 
        } else if (currentName === 'human' || currentName === 'cartoon' || currentName === 'logo') {
            backgroundSize = '100%'; 
        }

        return {
            border: '1px solid black',
            backgroundImage: imagePath ? `url(${imagePath})` : 'none',
            backgroundColor: backgroundColor, 
            backgroundPosition: 'center',
            backgroundSize: backgroundSize, 
            backgroundRepeat: 'no-repeat',
            borderRadius: '50%',
            width: `${BALL_DIAMETER}px`,
            height: `${BALL_DIAMETER}px`,
            position: 'absolute', 
            left: `${ballPosition.x}px`,
            top: `${ballPosition.y}px`,
            transition: running ? 'none' : 'all 0.3s ease', 
        };
    }, [currentName, ballPosition.x, ballPosition.y, running]);
    
    const handleKeyPress = useCallback((event) => {
        if (event.code === 'Space') {
            event.preventDefault();
            toggleRun();
            return;
        }

        const key = event.key;
        if (/^[0-6]$/.test(key)) {
            event.preventDefault();
            const index = parseInt(key);
            handleBallSelection(buttonNames[index]);
        }
    }, [toggleRun]);
    
    useEffect(() => {
        document.addEventListener('keydown', handleKeyPress);
        return () => {
            document.removeEventListener('keydown', handleKeyPress);
        };
    }, [handleKeyPress]);

    const ballOptions = [
        { name: 'none', label: 'None' },
        { name: 'basketball', label: 'Basketball' },
        { name: 'football', label: 'Football' },
        { name: 'volleyball', label: 'Volleyball' },
        { name: 'human', label: 'Human' },
        { name: 'cartoon', label: 'Cartoon' },
        { name: 'logo', label: 'Logo' },
    ];

    return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '65px' }}>
            <div style={{ width: 'fit-content' }}>
                <div 
                    className="anim-container" 
                    style={{ 
                        border: '1px solid black',
                        borderRadius: '1rem',
                        padding: '1rem',
                    }}
                >
                    {/* Animation Field */}
                    <div 
                        id="field" 
                        className="anim-field" 
                        style={{
                            border: '1px solid black',
                            borderRadius: '1rem',
                            // 💥 ใช้ตัวแปรที่ Import เข้ามา
                            backgroundImage: `url(${fieldBackground})`, 
                            backgroundPosition: 'center',
                            backgroundSize: 'cover',
                            width: `${FIELD_WIDTH}px`,
                            height: `${FIELD_HEIGHT}px`,
                            position: 'relative', 
                            overflow: 'hidden',
                        }}
                    >
                        {/* Animated Ball */}
                        <div id="ball" style={getBallStyle()} />
                    </div>

                    {/* Controls */}
                    <div className="anim-control d-flex justify-content-between p-4" style={{ marginTop: '1rem' }}>
                        <button 
                            id="run" 
                            className={running ? 'btn btn-danger' : 'btn btn-success'} 
                            onClick={toggleRun}
                        >
                            <span className={running ? 'bi bi-pause' : 'bi bi-play'}></span>&nbsp;{running ? 'PAUSE' : 'RUN'}
                        </button>
                        
                        <div>
                            {ballOptions.map((option) => (
                                <button
                                    key={option.name}
                                    className={getButtonClass(option.name, currentName)}
                                    onClick={() => handleBallSelection(option.name)}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Animation;