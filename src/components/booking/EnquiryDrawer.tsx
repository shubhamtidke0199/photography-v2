import { useEffect, useState } from "react";
import { shootTypes } from "@/config/homepage";
import { useEnquiry } from "@/context/EnquiryContext";
import { openWhatsApp } from "@/lib/whatsapp";

export default function EnquiryDrawer() {
  const { isOpen, preselectedType, closeEnquiry } = useEnquiry();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    shootType: "",
    eventDate: "",
    location: "",
    message: "",
  });

  useEffect(() => {
    if (isOpen && preselectedType) {
      setForm((f) => ({ ...f, shootType: preselectedType }));
    }
  }, [isOpen, preselectedType]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(form);
    closeEnquiry();
  };

  const update = (key: string, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <>
      <div
        className={`fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeEnquiry}
      />

      <aside
        className={`fixed right-0 top-0 z-[201] flex h-full w-full max-w-lg flex-col bg-studio-ivory text-studio-bg transition-transform duration-700 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-studio-bg/10 px-8 py-6">
          <span className="label-xs text-studio-bg/50">ENQUIRY</span>
          <button
            type="button"
            onClick={closeEnquiry}
            className="font-sans text-xs uppercase tracking-widest text-studio-bg/60 hover:text-studio-bg"
          >
            CLOSE ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto px-8 py-10">
          <h2 className="headline-xl mb-10 text-[clamp(2rem,5vw,3.5rem)]">
            TELL US
            <br />
            ABOUT YOUR STORY.
          </h2>

          <div className="space-y-6">
            {[
              { key: "name", label: "NAME", type: "text", required: true },
              { key: "phone", label: "WHATSAPP NUMBER", type: "tel", required: true },
              { key: "eventDate", label: "EVENT DATE", type: "date" },
              { key: "location", label: "CITY / LOCATION", type: "text" },
            ].map(({ key, label, type, required }) => (
              <div key={key}>
                <label className="label-xs mb-2 block text-studio-bg/40">{label}</label>
                <input
                  type={type}
                  required={required}
                  value={form[key as keyof typeof form]}
                  onChange={(e) => update(key, e.target.value)}
                  className="w-full border-b border-studio-bg/20 bg-transparent py-3 font-sans text-sm text-studio-bg outline-none transition-colors focus:border-studio-bg/60"
                />
              </div>
            ))}

            <div>
              <label className="label-xs mb-2 block text-studio-bg/40">
                WHAT ARE WE SHOOTING?
              </label>
              <select
                value={form.shootType}
                onChange={(e) => update("shootType", e.target.value)}
                className="w-full border-b border-studio-bg/20 bg-transparent py-3 font-sans text-sm text-studio-bg outline-none"
              >
                <option value="">Select...</option>
                {shootTypes.map((t) => (
                  <option key={t.id} value={t.label}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label-xs mb-2 block text-studio-bg/40">
                TELL US A LITTLE ABOUT IT
              </label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                className="w-full resize-none border-b border-studio-bg/20 bg-transparent py-3 font-sans text-sm text-studio-bg outline-none focus:border-studio-bg/60"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-10 w-full bg-studio-bg py-4 font-sans text-xs uppercase tracking-[0.2em] text-studio-ivory transition-opacity hover:opacity-80"
          >
            CONTINUE ON WHATSAPP ↗
          </button>
        </form>
      </aside>
    </>
  );
}
