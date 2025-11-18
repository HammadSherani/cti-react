import ReactDOM from 'react-dom/client';
import { Suspense } from 'react';
// import { GoogleOAuthProvider } from '@react-oauth/google';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import App from './App';
// const App = lazy(()=> import("./App"))

import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'simplebar-react/dist/simplebar.min.css';
import 'react-toastify/dist/ReactToastify.css';
import 'react-phone-input-2/lib/style.css';

import 'aos/dist/aos.css';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

import '../src/assets/scss/app.scss';

ReactDOM.createRoot(document.getElementById('root')).render(
  <>
    <BrowserRouter>
      {/* <GoogleOAuthProvider clientId="600109082451-rp6tqod6bo08mdtgoi9ai7mvmr8p9ij6.apps.googleusercontent.com"> */}
      <Provider store={store}>
        <Suspense>
          <App />
        </Suspense>
      </Provider>
      {/* </GoogleOAuthProvider> */}
    </BrowserRouter>
  </>,
);
