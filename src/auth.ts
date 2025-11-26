import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import { authConfig } from "@/auth.config"

// const prisma = new PrismaClient()

export const { handlers, auth, signIn, signOut } = NextAuth({
    ...authConfig,
    adapter: PrismaAdapter(prisma),
    session: { strategy: "jwt" },
    providers: [
        Google,
        Credentials({
            name: "Development Login",
            credentials: {
                email: { label: "Email", type: "email", placeholder: "user@example.com" },
            },
            async authorize(credentials) {
                // Mock user for development
                return {
                    id: "cmifij5eb0000ucxb4pasj5ac",
                    name: "Dev User",
                    email: credentials.email as string,
                    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dev",
                }
            }
        })
    ],
})
