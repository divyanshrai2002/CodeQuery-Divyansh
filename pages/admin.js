// pages/admin.js
import { getSession } from 'next-auth/react';

export default function AdminPage({ user }) {
  return <h1>Welcome Admin: {user.name}</h1>;
}

export async function getServerSideProps(context) {
  const session = await getSession(context);

  if (!session || session.user.role !== 'admin') {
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
