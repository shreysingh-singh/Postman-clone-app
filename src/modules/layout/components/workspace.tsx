"use client";

import { Button } from "@/components/ui/button";
import { Hint } from "@/components/ui/hint";
import { Loader, Plus, User } from "lucide-react";
import React, { useEffect, useState } from "react";

import CreateWorkspace from "./create-workspace";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useWorkspaces } from "@/modules/workspace/hooks/workspace";
import { useWorkspaceStore } from "../store";


const WorkSpace = () => {
    return (
      <Hint label="Change WorkSpace">
        <Button className="border-indigo-400 bg-indigo-400/10">
          <User className="size-4 text-indigo-400" />
          <span className="text-sm text-indigo-400 font-semibold">
            Personal Workspace
          </span>
        </Button>
      </Hint>
    );
}

export default WorkSpace