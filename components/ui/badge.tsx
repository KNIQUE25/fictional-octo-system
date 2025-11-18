import * as React from "react";

import { cn } from "./utils";

function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="badge" className={cn("inline-flex items-center", className)} {...props} />;
}

export { Badge };
