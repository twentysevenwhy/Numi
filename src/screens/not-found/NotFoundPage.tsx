import Link from 'next/link';

export const NotFoundPage = () => {
  return (
    <main>
      <h1>404</h1>
      <p>Page not found.</p>
      <Link href="/">Return to home</Link>
    </main>
  );
};
