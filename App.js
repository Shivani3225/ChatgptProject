import { useEffect } from 'react';
import Appnavigation from './src/navigation/Appnavigation';
import { apicall } from './src/api/OpenAi';

export default function App() {
  useEffect(() => {
    apicall('what is quantum computing?', []).then((response) => {
      console.log('API Response:', response);
    });
    console.log('App started');
  }, []);
  return <Appnavigation />;
}
