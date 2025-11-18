import * as React from "react";

import { cn } from "./utils";

function Avatar({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="avatar" className={cn("inline-flex items-center", className)} {...props} />;
}

export { Avatar };
