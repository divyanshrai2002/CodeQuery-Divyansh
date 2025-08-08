import { getCsrfToken } from 'next-auth/react';
import styles from '../../styles/signin.module.css'; // adjust path if needed

export default function SignIn({ csrfToken }) {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Sign in to your account</h1>
        <form method="post" action="/api/auth/callback/credentials">
          <input name="csrfToken" type="hidden" defaultValue={csrfToken} />

          <label htmlFor="username" className={styles.label}>Username</label>
          <input
            id="username"
            name="username"
            type="text"
            className={styles.input}
            required
            placeholder="Enter your username"
          />

          <label htmlFor="password" className={styles.label}>Password</label>
          <input
            id="password"
            name="password"
            type="password"
            className={styles.input}
            required
            placeholder="Enter your password"
          />

          <button type="submit" className={styles.button}>Sign in</button>
        </form>
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  return {
    props: {
      csrfToken: await getCsrfToken(context),
    },
  };
}

