import React from 'react';
import ReactDOM from 'react-dom/client';
import 'leaflet/dist/leaflet.css';
import './styles/app.css';
import { App } from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { ApolloProviderWrapper } from './graphql/client.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <ApolloProviderWrapper>
        <App />
      </ApolloProviderWrapper>
    </AuthProvider>
  </React.StrictMode>
);