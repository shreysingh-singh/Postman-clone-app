import { currentUser } from "@/modules/authentication/actions";
import { Button } from "../components/ui/button";
import Image from "next/image";
import UserButton from "@/modules/authentication/components/user-button";
import { use } from "react";

export default async function Home() {
  const user = await currentUser();

  return (
    <div className="flex justify-center align-middle">
      <UserButton user={user} />
    </div>
  );
}
