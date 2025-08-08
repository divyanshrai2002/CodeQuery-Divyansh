// pages/dashboard.js
import { getSession } from 'next-auth/react';

export default function Dashboard({ user }) {
  return <h1>Dashboard - Hello {user.name} ({user.role})</h1>;
}

export async function getServerSideProps(context) {
  const session = await getSession(context);

  if (!session || !['admin', 'user'].includes(session.user.role)) {
    return {
      redirect: {
        destination: '/',
        permanent: false
      }
    };
  }

  return {
    props: { user: session.user }
  };
}
