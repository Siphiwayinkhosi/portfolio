const metrics = [
  { title: "Awaiting reply", value: "04" },
  { title: "Unread", value: "02" },
  { title: "Open tasks", value: "03" },
];

const messages = [
  { contact: "Sample contact 01", subject: "Appointment enquiry", status: "Needs reply" },
  { contact: "Sample contact 02", subject: "Requested a document", status: "Unread" },
  { contact: "Sample contact 03", subject: "Booking confirmed", status: "Replied" },
];

export default function CrmPreview() {
  return (
    <div
      className="crm-preview"
      role="img"
      aria-label="Illustration of the WhatsApp CRM overview with synthetic data, showing a shared message inbox, reply status, and team follow-up tasks."
    >
      <div className="crm-window" aria-hidden="true">
        <aside className="crm-sidebar">
          <div className="crm-brand">
            <span className="crm-brand-icon">
              <svg fill="none" viewBox="0 0 24 24">
                <path d="M4 6h16v10H8l-4 3V6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
            </span>
            WhatsApp CRM
          </div>
          <p>WORKSPACE</p>
          {["Overview", "Inbox", "Contacts", "Tasks", "Templates", "Automation"].map((item) => (
            <div className="crm-nav-item" key={item}><i />{item}</div>
          ))}
        </aside>
        <div className="crm-content">
          <div className="crm-topline"><span>Workspace / Overview</span><span>Sample data</span></div>
          <div className="crm-welcome">
            <div><strong>Team overview</strong><span>Messages and follow-ups in one place.</span></div>
            <span className="crm-add">+ Add task</span>
          </div>
          <div className="crm-metrics">
            {metrics.map(({ title, value }) => (
              <div key={title}><span>{title}</span><strong>{value}</strong></div>
            ))}
          </div>
          <div className="crm-panels">
            <div className="crm-panel">
              <strong>Latest messages</strong>
              {messages.map(({ contact, subject, status }, index) => (
                <div className="crm-message" key={contact}>
                  <span className="crm-avatar">{String(index + 1).padStart(2, "0")}</span>
                  <span><b>{contact}</b><small>{subject}</small></span>
                  <span className="crm-message-status">{status}</span>
                </div>
              ))}
            </div>
            <div className="crm-panel crm-tasks">
              <strong>Team tasks</strong>
              <span><i /> Send appointment details</span>
              <span><i /> Share the welcome document</span>
              <span><i /> Confirm next steps</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
