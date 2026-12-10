
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import AppLayout from './layouts/app-layout';

import {
  LandingPage,
  Onboarding,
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
        path: '/onboarding',
        element: <Onboarding />,
      },
      {
        path: '/jobs',
        element: <JobListing />,
      },
      {
        path: '/job/:id',
        element: <Job />,
      },
      {
        path: '/post-job',
        element: <PostJob />,
      },
      {
        path: '/saved-job',
        element: <SavedJobs />,
      },
      {
        path: '/my-jobs',
        element: <MyJobs />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
