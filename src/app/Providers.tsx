import { HashbrownProvider } from "@hashbrownai/react";
import type { ReactElement, ReactNode } from "react";
// import { useMemo } from "react";

export default function Providers({
  children,
}: {
  children: ReactNode;
}): ReactElement {
  // const middleware = useMemo(
  //   () => [
  //     (request: RequestInit) => ({
  //       // you can modify the RequestInit object here
  //     }),
  //   ],
  //   [/* dependencies */]
  // );

  return (
    <HashbrownProvider
      url={`${window.location.origin}/chat`}
      // middleware={middleware}
    >
      {children}
    </HashbrownProvider>
  );
}
