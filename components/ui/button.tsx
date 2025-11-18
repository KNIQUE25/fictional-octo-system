import * as React from "react";

import { cn } from "./utils";

function Button({ className, ...props }: React.ComponentPropsWithoutRef<"button">) {
  return <button data-slot="button" className={cn("inline-flex items-center", className)} {...props} />;
}

export { Button };
