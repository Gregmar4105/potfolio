import { useRouteError } from 'react-router-dom';
import Error401 from '../errors/401';
import Error404 from '../errors/404';
import Error500 from '../errors/500';

export default function ErrorPage() {
  const error = useRouteError() as { status?: number; statusText?: string; message?: string } | null | undefined;
  console.error('Captured Route Error:', error);

  if (error?.status === 401) {
    return <Error401 />;
  }

  if (error?.status === 404) {
    return <Error404 />;
  }

  // General server/system errors or other codes fallback to 500
  return <Error500 message={error?.statusText || error?.message || 'Unexpected application boundary error.'} />;
}

