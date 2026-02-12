import React from 'react';
import { Button, ConfigProvider } from 'antd';

const Welcome = ({ onStart }) => {
  return (
    <ConfigProvider theme={{
      token: {
        colorPrimary: '#ff80ab',
        borderRadius: 12,
      },
    }}>
      <div className="welcome-container">
        <h1>Happy Valentine's Day, My Love!</h1>
        <p>Get ready for a little game to unlock your special gift.</p>
        <Button 
          type="primary" 
          size="large"
          onClick={onStart} 
          className="start-button"
          style={{
            backgroundColor: '#ff80ab',
            borderColor: '#ff80ab',
            fontSize: '1rem',
            height: '48px',
            minWidth: '150px',
          }}
        >
          Start the Game
        </Button>
      </div>
    </ConfigProvider>
  );
};

export default Welcome;
