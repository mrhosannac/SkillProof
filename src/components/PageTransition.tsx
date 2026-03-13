import { ReactNode } from "react";

const PageTransition = ({ children }: { children: ReactNode }) => (
  <div className="animate-fade-up">{children}</div>
);

export default PageTransition;
