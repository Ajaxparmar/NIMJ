import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { AuthOptions } from "next-auth";

/* ======================================================
   Prisma Singleton (Prevents Multiple Instances in Dev)
====================================================== */

interface CustomGlobal extends globalThis.Global {
  prisma?: PrismaClient;
}

const globalForPrisma = globalThis as unknown as CustomGlobal;

const prisma =
  globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

/* ======================================================
   Role Type (Matches Prisma Enum)
====================================================== */

type Role = "ADMIN" | "USER"| "SUPER_ADMIN";

/* ======================================================
   NextAuth Type Augmentation
====================================================== */

declare module "next-auth" {
  interface User {
    id: string;
    role: Role;
  }

  interface Session {
    user: {
      id: string;
      role: Role;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: Role;
  }
}

/* ======================================================
   Auth Configuration
====================================================== */

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        username: {
          label: "Username or Email",
          type: "text",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        try {
          if (!credentials?.username || !credentials?.password) {
            return null;
          }

          /* ---------------------------------------------
             Find User (Username OR Email)
          --------------------------------------------- */

          const user = await prisma.user.findFirst({
            where: {
              OR: [
                { username: credentials.username },
                { email: credentials.username },
              ],
            },
          });

          if (!user || !user.password) {
            return null;
          }

          /* ---------------------------------------------
             Check Password
          --------------------------------------------- */

          const isValid = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!isValid) {
            return null;
          }

          /* ---------------------------------------------
             Return User Object
          --------------------------------------------- */

          return {
            id: user.id,
            name: user.username,
            email: user.email,
            role: user.role as Role,
          };
        } catch (error) {
          console.error("Auth Error:", error);
          return null;
        }
      },
    }),
  ],

  /* ======================================================
     Pages
  ===================================================== */

  pages: {
    signIn: "/login",
  },

  /* ======================================================
     Session
  ===================================================== */

  session: {
    strategy: "jwt",
  },

  /* ======================================================
     Callbacks
  ===================================================== */

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user && token) {
        session.user.id = token.id as string;
        session.user.role = token.role as Role;
      }

      return session;
    },
  },

  /* ======================================================
     Security
  ===================================================== */

  secret: process.env.AUTH_SECRET,

  debug: false, // Set true only when debugging
};

/* ======================================================
   Handler
====================================================== */

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
