import React from 'react';
import { Provider } from 'react-redux';

import { store } from './app/store';
import ExperienceRuntime from './components/ExperienceRuntime';

const App = () => {
  return (
    <Provider store={store}>
      <ExperienceRuntime />
    </Provider>
  );
};

export default App;