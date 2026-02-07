import { useState } from "react";

export function useAuth(isAutherised?: boolean) {
  const [isAuth, setIsAuth] = useState<boolean>(true);

  // ...

  return isAuth;
}
