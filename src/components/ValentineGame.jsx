import React, { useState, useRef } from 'react';
import { Button, ConfigProvider } from 'antd';
import './ValentineGame.css';

const ValentineGame = () => {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ top: '80%', left: '30%' });
  const noButtonRef = useRef(null);

  const handleNoClick = () => {
    setNoCount(noCount + 1);

    if (noButtonRef.current) {
      const buttonWidth = noButtonRef.current.offsetWidth;
      const buttonHeight = noButtonRef.current.offsetHeight;
      const container = noButtonRef.current.parentElement?.parentElement;
      
      // Get safe boundaries for button placement
      const maxWidth = window.innerWidth - buttonWidth - 20; // 20px margin
      const maxHeight = window.innerHeight - buttonHeight - 20;
      
      // Ensure the button does not go off-screen
      const newTop = Math.max(20, Math.random() * Math.max(20, maxHeight));
      const newLeft = Math.max(20, Math.random() * Math.max(20, maxWidth));
      
      setNoButtonPosition({ top: `${newTop}px`, left: `${newLeft}px` });
    }
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely certain?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of heart?",
      "Wouldn't you reconsider?",
      "Is that your final answer?",
      "You're breaking my heart ;(",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  const handleYesClick = () => {
    setYesPressed(true);
  };

  return (
    <ConfigProvider theme={{
      token: {
        colorPrimary: '#4CAF50',
        borderRadius: 12,
      },
    }}>
      <div className="valentine-container">
        {yesPressed ? (
          <>
            <img
              alt="bears kissing"
              src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
            />
            <div className="text-container">Ok yay!!!</div>
          </>
        ) : (
          <>
            <img
              alt="bears with hearts"
              src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif"
              className='bears-with-hearts'
            />
            <h1 className="text-container">Will you be my Valentine?</h1>
            <div className="buttons-container">
              <Button
                type="primary"
                // size="large"
                className="yes-button"
                style={{ 
                  fontSize: `16px`,
                  backgroundColor: '#4CAF50',
                  borderColor: '#4CAF50',
                  minWidth: '150px',
                  maxWidth: '200px',
                }}
                onClick={handleYesClick}
              >
                Yes
              </Button>
              <Button
                ref={noButtonRef}
                danger
                className="no-button"
                style={{ 
                  position: 'absolute', 
                  top: noButtonPosition.top, 
                  left: noButtonPosition.left,
                  backgroundColor: '#f44336',
                  borderColor: '#f44336',
                  color: 'white',
                  maxWidth: '200px',
                }}
                onMouseOver={handleNoClick}
                onTouchStart={handleNoClick}
                onClick={handleNoClick}
              >
                {getNoButtonText()}
              </Button>
            </div>
          </>
        )}
      </div>
    </ConfigProvider>
  );
};

export default ValentineGame;
