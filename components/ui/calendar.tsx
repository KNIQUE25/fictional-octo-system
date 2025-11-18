import * as React from "react";

import { cn } from "./utils";

function Calendar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="calendar" className={cn("inline-flex", className)} {...props} />;
}

export { Calendar };
