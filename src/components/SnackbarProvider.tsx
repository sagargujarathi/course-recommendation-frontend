import { createContext, useContext, useState, type ReactNode } from "react";
import { Snackbar, Alert } from "@mui/material";

type SnackbarOptions = {
  message: string;
  severity?: "success" | "info" | "warning" | "error";
};

const SnackbarContext = createContext<(opts: SnackbarOptions) => void>(
  () => {}
);

export function useAppSnackbar() {
  return useContext(SnackbarContext);
}

export default function SnackbarProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [opts, setOpts] = useState<SnackbarOptions>({
    message: "",
    severity: "info",
  });

  function show(o: SnackbarOptions) {
    setOpts(o);
    setOpen(true);
  }

  return (
    <SnackbarContext.Provider value={show}>
      {children}
      <Snackbar
        open={open}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        autoHideDuration={4000}
        onClose={() => setOpen(false)}
      >
        <Alert
          onClose={() => setOpen(false)}
          severity={opts.severity}
          sx={{ width: "100%" }}
        >
          {opts.message}
        </Alert>
      </Snackbar>
    </SnackbarContext.Provider>
  );
}
