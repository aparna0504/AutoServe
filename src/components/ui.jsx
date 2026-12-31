import React, { useEffect } from "react";

const STATUS_ICON = { Pending: "⏳", "In Progress": "🔧", Completed: "✅", Cancelled: "🚫" };

export function StatusBadge({ status }) {
  return (
    <span className={`badge badge-${String(status).replace(/\s/g, "")}`}>
      {STATUS_ICON[status]} {status}
    </span>
  );
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children && <div className="row">{children}</div>}
    </div>
  );
}

export function ErrorAlert({ children }) {
  return children ? <div className="alert alert-error" role="alert">⚠️ <span>{children}</span></div> : null;
}

export function Loading({ rows = 4 }) {
  return (
    <div aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }).map((_, i) => <div className="skeleton" key={i} />)}
    </div>
  );
}

export function EmptyState({ icon = "📭", title, text, action }) {
  return (
    <div className="empty">
      <div className="ico">{icon}</div>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {action}
    </div>
  );
}

export function Stars({ value }) {
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {"★".repeat(value)}<span className="off">{"★".repeat(5 - value)}</span>
    </span>
  );
}

export function Modal({ title, children, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        {children}
      </div>
    </div>
  );
}

// Replaces window.confirm with a clear, friendly dialog.
export function ConfirmDialog({ title, message, confirmText = "Yes, remove", onConfirm, onClose }) {
  return (
    <Modal title={title} onClose={onClose}>
      <h3>{title}</h3>
      <p>{message}</p>
      <div className="row">
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-danger" onClick={() => { onConfirm(); onClose(); }} autoFocus>{confirmText}</button>
      </div>
    </Modal>
  );
}

export function PasswordInput({ label = "Password", ...props }) {
  const [show, setShow] = React.useState(false);
  return (
    <div className="field">
      <label>{label}</label>
      <div className="pw-wrap">
        <input type={show ? "text" : "password"} {...props} />
        <button type="button" className="pw-toggle" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
      </div>
    </div>
  );
}
