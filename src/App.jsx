import React from 'react';
import { ConfigProvider } from 'antd';
import ValentineGame from './components/ValentineGame';
import './App.css';

function App() {
  return (
    <ConfigProvider theme={{
      token: {
        fontFamily: "'Georgia', serif",
        colorPrimary: '#d81b60',
        borderRadius: 12,
        controlHeight: 48,
      },
      components: {
        Button: {
          controlHeight: 48,
          borderRadius: 12,
        },
      },
    }}>
      <div className="App">
        <ValentineGame />
      </div>
    </ConfigProvider>
  );
}

export default App;
