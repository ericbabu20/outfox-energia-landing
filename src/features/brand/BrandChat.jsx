import { useEffect, useRef, useState } from "react";

/**
 * The round fox button at the bottom-right and the small contact panel it opens (spec section 6.5).
 * Pre-launch there is no chat service yet, so the panel lists the other ways to reach Outfox.
 * When a chat service exists, open it from `openChat` instead of this panel.
 */
export function BrandChat({ copy, contact, contactHref }) {
  const { chat } = copy;
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  // Escape or a click outside closes the panel, and focus goes back to the button.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onClick = (event) => {
      if (panelRef.current?.contains(event.target) || buttonRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <>
      {open ? (
        <div className="chatpanel" role="dialog" aria-label={chat.panelLabel} ref={panelRef}>
          <button type="button" className="x" aria-label={chat.close} ref={closeRef} onClick={close}>
            ✕
          </button>
          <div className="cp-head">
            <img src="/assets/fox-head.webp" width="240" height="240" alt="" />
            <div>
              <h3>{chat.hello}</h3>
              <p className="hint">{chat.weAre}</p>
            </div>
          </div>
          <p className="hint">{chat.note}</p>
          <a className="chan" href={`mailto:${contact.email}`}>
            <i>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </i>
            <b>{chat.email}</b>
            <span>{contact.email}</span>
          </a>
          {contact.phone ? (
            <a className="chan" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
              <i>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A16 16 0 0 1 3 6a3 3 0 0 1 3-3z" fill="currentColor" />
                </svg>
              </i>
              <b>{contact.phone}</b>
            </a>
          ) : null}
          <a className="chan" href={contactHref} onClick={() => setOpen(false)}>
            <i>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            </i>
            <b>{chat.more}</b>
            <span>{chat.moreText}</span>
          </a>
        </div>
      ) : null}
      <button
        type="button"
        className="chatbtn"
        id="chatbtn"
        ref={buttonRef}
        aria-haspopup="dialog"
        aria-expanded={open}
        title={chat.label}
        aria-label={chat.aria}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="av">
          <img className="fox-head" src="/assets/fox-head.webp" width="240" height="240" alt="" />
          <span className="dot" aria-hidden="true" />
        </span>
        <span className="lbl">{chat.label}</span>
      </button>
    </>
  );
}
