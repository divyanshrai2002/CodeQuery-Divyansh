// pages/api/auth/[...nextauth].js
import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const users = [
          { id: 1, name: "Admin", username: "admin", password: "admin123", role: "admin" },
          { id: 2, name: "User", username: "user", password: "user123", role: "user" }
        ];

        const user = users.find(
          u => u.username === credentials.username && u.password === credentials.password
        );

        return user || null;
      }
    })
  ],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role;
      return session;
    }
  },
  pages: {
    signIn: '/auth/signin',
  }
});

// ✅ FIX: export default (not GET/POST)
export default handler;
