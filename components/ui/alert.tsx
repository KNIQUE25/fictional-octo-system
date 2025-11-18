import * as React from "react";

import { cn } from "./utils";

function Alert({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert" className={cn("p-4 rounded-md", className)} {...props} />;
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-description" className={cn("text-sm", className)} {...props} />;
}

export { Alert, AlertDescription };
