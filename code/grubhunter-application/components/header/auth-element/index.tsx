import { signIn, signOut, useSession } from "next-auth/react";
import Button from "@/components/button";
import Link from "next/link";

export default function AuthElement() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;

  if (!session) {
    return (
      <Button clickHandler={() => signIn("github")}>
        Sign In
      </Button>
    );
  }

  return (
    <div>
      <p>{session.user?.name}</p>

      <Button variant="outline">
        <Link href={`/list/${session.user.fdlst_private_userId}`}>
          Your Wishlist
        </Link>
      </Button>

      <Button clickHandler={() => signOut()}>
        Sign Out
      </Button>
    </div>
  );
}