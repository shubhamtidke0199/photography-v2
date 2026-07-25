import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface EnquiryContextValue {
  isOpen: boolean;
  preselectedType: string;
  openEnquiry: (shootType?: string) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedType, setPreselectedType] = useState("");

  const openEnquiry = useCallback((shootType = "") => {
    setPreselectedType(shootType);
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryContext.Provider value={{ isOpen, preselectedType, openEnquiry, closeEnquiry }}>
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used within EnquiryProvider");
  return ctx;
}
