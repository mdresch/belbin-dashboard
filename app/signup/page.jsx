// src/app/signup/page.jsx

import { createAdminClient } from "@/lib/server/appwrite";
import { redirect } from "next/navigation";

export async function signUpWithEmail(formData) {
  "use server";
  const email = formData.get("email");
  const password = formData.get("password");
  const name = formData.get("name");

  const { account } = await createAdminClient();
  await account.create("unique()", email, password, name);

  // Optionally, create a session and set a cookie here

  redirect("/account");
}

import { getLoggedInUser } from "@/lib/server/appwrite";

export default async function SignUpPage() {
  const user = await getLoggedInUser();
  if (user) redirect("/account");

  return (
    <>
      <form action={signUpWithEmail}>
        <input id="email" name="email" placeholder="Email" type="email" />
        <input id="password" name="password" placeholder="Password" minLength={8} type="password" />
        <input id="name" name="name" placeholder="Name" type="text" />
        <button type="submit">Sign up</button>
      </form>
    </>
  );
}

