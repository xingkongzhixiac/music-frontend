// src/App.tsx
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import BasicLayout from './components/Layout/BasicLayout';

// App 仅作为“容器”和“配置入口”
// 未来可以在这里套更多的 Provider (比如 Redux Provider, ThemeProvider 等)
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <BasicLayout />
    </BrowserRouter>
  );
};

export default App;