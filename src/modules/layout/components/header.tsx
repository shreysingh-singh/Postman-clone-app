"use client";

import { Unplug } from "lucide-react";
import { userProps } from "../types";
import UserButton from "@/modules/authentication/components/user-button";
import SearchBar from "@/modules/layout/components/searchBar";
import InviteMember from "./invite-member";
import WorkSpace from "./workspace";

interface Props {
  user: userProps;
}

const Hearder = ({ user }: Props) => {
  return (
    <header className="gird grid-cols-5 grid-rows-1 gap-2 overflow-x-auto overflow-hidden p-2 border items-center justify-between flex">
      <div className="col-span-2 flex items-center justify-items-start space-x-2 hover:cursor-pointer hover:opacity-80 ml-4">
        <Unplug size={28} className="text-indigo-400" />
      </div>
      <div className="flex items-center justify-between col-span-1 space-x-2">
        <div
          className="border-animation relative p-px rounded flex-1 slef-stretch overflow-hidden flex items-center justify-center"
          aria-hidden="true"
        >
          <SearchBar />
        </div>
      </div>
      <div className="col-span-2 flex items-center justify-end space-x-2 hover:cursor-pointer hover:opacity-80 ">
        <InviteMember />
        <WorkSpace />
        <UserButton user={user} size="sm" />
      </div>
    </header>
  );
};
export default Hearder;
