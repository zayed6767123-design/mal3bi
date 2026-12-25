import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';
import {initStandaloneAppBehavior} from './utils/standaloneMode';

initStandaloneAppBehavior();
registerSW({immediate: true});

createRoot(document.getElementById('root')!).render(<App />);
