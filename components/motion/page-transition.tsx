import { ViewTransition } from "react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition default="none" enter="page-fade" exit="page-fade">
      {children}
    </ViewTransition>
  );
}
