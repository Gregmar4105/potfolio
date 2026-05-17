import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import Error404 from '../errors/404';
import ErrorPage from '../pages/ErrorPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: '',
        element: <Home />,
      },
      {
        path: 'about',
        element: <Home />,
      },
      {
        path: 'projects',
        element: <Home />,
      },
      {
        path: 'contact',
        element: <Home />,
      },
      {
        path: '*',
        element: <Error404 />,
      },
    ],
  },
]);
