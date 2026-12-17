
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ThemeProvider } from "./components/theme-provider";
import ProtectedRoute from './components/protected-route';
import AppLayout from './layouts/app-layout';



import {
  LandingPage,
  Onboarding,
  SignInPage,
  JobListing,
  Job,
  PostJob,
  SavedJobs,
  MyJobs,
} from './pages';

import './App.css';

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <LandingPage />,
      },
      {
        path: '/sign-in/*',
        element: <SignInPage />,
      },
      
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: '/onboarding',
            element: <Onboarding />,
          },
          {
            element: <ProtectedRoute allowedRoles={['candidate']} />,
            children: [
              {
                path: '/jobs',
                element: <JobListing />,
              },
              {
                path: '/job/:id',
                element: <Job />,
              },
              {
                path: '/saved-jobs',
                element: <SavedJobs />,
              },
            ],
          },
          {
            element: <ProtectedRoute allowedRoles={['recruiter']} />,
            children: [
              {
                path: '/post-job',
                element: <PostJob />,
              },
              {
                path: '/my-jobs',
                element: <MyJobs />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

function App() {
  
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
