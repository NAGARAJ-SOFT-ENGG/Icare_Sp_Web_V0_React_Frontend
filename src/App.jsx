import { useRoutes } from 'react-router-dom';
import { Suspense } from 'react';
// import './assets/styles/tailwind.css';
import { routes } from './routes/routes';
// import { MantineProvider } from '@mantine/core';
import { SearchProvider, SignupProvider, SignInProvider } from '@context';
import {ICSpinner} from '@components';

function App() {
  const routing = useRoutes(routes);

  return (
   <Suspense fallback={<ICSpinner />}>
      {/* <MantineProvider withGlobalStyles withNormalizeCSS> */}
        <SignInProvider>
          <SignupProvider>
            <SearchProvider>
              {routing}
            </SearchProvider>
          </SignupProvider>
        </SignInProvider>
      {/* </MantineProvider> */}
    </Suspense>

  );
};
export default App
