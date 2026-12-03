import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster theme="dark" richColors position="bottom-right" closeButton />
    </>
  );
}
