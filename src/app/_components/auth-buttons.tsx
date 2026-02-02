"use client";

import { signIn, signOut } from "next-auth/react";

export function LoginButton() {
    return (
        <button
            onClick={() => signIn("google")}
            className="rounded-full bg-white/10 px-10 py-3 font-semibold no-underline transition hover:bg-white/20"
        >
            Sign in with Google
        </button>
    );
}

export function LogoutButton() {
    return (
        <button
            onClick={() => signOut()}
            className="rounded-full bg-white/10 px-10 py-3 font-semibold no-underline transition hover:bg-white/20"
        >
            Sign out
        </button>
    );
}
