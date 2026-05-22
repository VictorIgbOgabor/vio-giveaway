import { useState } from "react";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvgqgpqd";

const platforms = ["WhatsApp", "Instagram", "TikTok", "Facebook", "X (Twitter)", "Paid Ad", "Other"];
const roles = ["Graphic Designer", "Photographer", "Video Editor", "Developer", "Artist", "Creative Entrepreneur", "Other"];
const durations = ["Less than 1 year", "1 to 2 years", "3 to 5 years", "More than 5 years"];
const siteStatus = [
  "No, I have nothing online",
  "I have social media only",
  "I have a basic site but it's not converting",
];

export default function GiveawayForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    role: "",
    duration: "",
    siteStatus: "",
    why: "",
    workLink: "",
    platform: "",
  });

  const steps = [
    {
      id: "intro",
      label: "Who Are You?",
      fields: ["name", "whatsapp"],
    },
    {
      id: "work",
      label: "Your Work",
      fields: ["role", "duration", "siteStatus"],
    },
    {
      id: "story",
      label: "Your Story",
      fields: ["why", "workLink", "platform"],
    },
  ];

  const update = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const canNext = () => {
    const f = steps[step].fields;
    if (step === 0) return form.name.trim() && form.whatsapp.trim();
    if (step === 1) return form.role && form.duration && form.siteStatus;
    if (step === 2) return form.why.trim().length > 20 && form.platform;
    return true;
  };

  const submit = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection.");
    }
    setLoading(false);
  };

  return (
    <div style={styles.root}>
      {/* Background layers */}
      <div style={styles.bgGlow1} />
      <div style={styles.bgGlow2} />
      <div style={styles.grain} />

      <div style={styles.wrapper}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.badge}>GIVEAWAY</div>
          <div style={styles.logo}>VIO</div>
          <h1 style={styles.headline}>
            Get a <span style={styles.accent}>Free</span>
            <br />Portfolio Website
          </h1>
          <p style={styles.sub}>
            We are selecting <strong style={styles.orange}>2 worthy creatives</strong> to receive a high-converting
            portfolio website at absolutely no cost.
          </p>
          <div style={styles.pills}>
            {["Designers", "Photographers", "Developers", "Artists", "Video Editors"].map((t) => (
              <span key={t} style={styles.pill}>{t}</span>
            ))}
          </div>
        </header>

        {submitted ? (
          <div style={styles.success}>
            <div style={styles.successIcon}>🎉</div>
            <h2 style={styles.successTitle}>Application Received!</h2>
            <p style={styles.successText}>
              Thank you, <strong>{form.name.split(" ")[0]}</strong>. Your application is in. We will review all
              entries and contact the 2 winners via WhatsApp within 10 days of the closing date.
            </p>
            <p style={styles.successNote}>Good luck. Make it count.</p>
            <div style={styles.dividerLine} />
            <p style={styles.successBrand}>vioportfolio.name.ng</p>
          </div>
        ) : (
          <div style={styles.card}>
            {/* Step indicator */}
            <div style={styles.stepRow}>
              {steps.map((s, i) => (
                <div key={i} style={styles.stepItem}>
                  <div
                    style={{
                      ...styles.stepDot,
                      ...(i === step ? styles.stepDotActive : {}),
                      ...(i < step ? styles.stepDotDone : {}),
                    }}
                  >
                    {i < step ? "✓" : i + 1}
                  </div>
                  <span style={{ ...styles.stepLabel, ...(i === step ? styles.stepLabelActive : {}) }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            <div style={styles.formBody}>
              {step === 0 && (
                <div style={styles.fields}>
                  <Field label="Full Name" required>
                    <input
                      style={styles.input}
                      placeholder="e.g. Amaka Osei"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                    />
                  </Field>
                  <Field label="WhatsApp Number" required hint="We will contact winners via WhatsApp">
                    <input
                      style={styles.input}
                      placeholder="e.g. 08012345678"
                      value={form.whatsapp}
                      onChange={(e) => update("whatsapp", e.target.value)}
                    />
                  </Field>
                </div>
              )}

              {step === 1 && (
                <div style={styles.fields}>
                  <Field label="What do you do?" required>
                    <div style={styles.optionGrid}>
                      {roles.map((r) => (
                        <Option key={r} label={r} selected={form.role === r} onSelect={() => update("role", r)} />
                      ))}
                    </div>
                  </Field>
                  <Field label="How long have you been doing this?" required>
                    <div style={styles.optionRow}>
                      {durations.map((d) => (
                        <Option key={d} label={d} selected={form.duration === d} onSelect={() => update("duration", d)} />
                      ))}
                    </div>
                  </Field>
                  <Field label="Do you currently have a portfolio website?" required>
                    <div style={styles.optionCol}>
                      {siteStatus.map((s) => (
                        <Option key={s} label={s} selected={form.siteStatus === s} onSelect={() => update("siteStatus", s)} />
                      ))}
                    </div>
                  </Field>
                </div>
              )}

              {step === 2 && (
                <div style={styles.fields}>
                  <Field
                    label="Why do you need this portfolio website right now?"
                    required
                    hint="Be specific. This is the most important question. Generic answers will not be considered."
                  >
                    <textarea
                      style={styles.textarea}
                      placeholder="Tell us your real situation. The more honest and specific you are, the better your chances."
                      value={form.why}
                      onChange={(e) => update("why", e.target.value)}
                      rows={5}
                    />
                    <span style={styles.charCount}>{form.why.length} characters</span>
                  </Field>
                  <Field label="Share a link to your work" hint="Instagram, Behance, Google Drive, anything showing your work. Optional but helpful.">
                    <input
                      style={styles.input}
                      placeholder="https://"
                      value={form.workLink}
                      onChange={(e) => update("workLink", e.target.value)}
                    />
                  </Field>
                  <Field label="Where did you hear about this giveaway?" required>
                    <div style={styles.optionGrid}>
                      {platforms.map((p) => (
                        <Option key={p} label={p} selected={form.platform === p} onSelect={() => update("platform", p)} />
                      ))}
                    </div>
                  </Field>
                </div>
              )}
            </div>

            {error && <p style={styles.error}>{error}</p>}

            {/* Navigation */}
            <div style={styles.navRow}>
              {step > 0 && (
                <button style={styles.backBtn} onClick={() => setStep((s) => s - 1)}>
                  ← Back
                </button>
              )}
              {step < steps.length - 1 ? (
                <button
                  style={{ ...styles.nextBtn, ...(canNext() ? {} : styles.btnDisabled) }}
                  onClick={() => canNext() && setStep((s) => s + 1)}
                >
                  Continue →
                </button>
              ) : (
                <button
                  style={{ ...styles.submitBtn, ...(canNext() && !loading ? {} : styles.btnDisabled) }}
                  onClick={() => canNext() && !loading && submit()}
                >
                  {loading ? "Submitting..." : "Submit Application"}
                </button>
              )}
            </div>

            <p style={styles.tc}>T&C applies. Only 2 winners will be selected. Applications close in 7 days.</p>
          </div>
        )}

        {/* Footer */}
        <footer style={styles.footer}>
          <span>📱 08146589595</span>
          <span>🌐 vioportfolio.name.ng</span>
          <span>@Victorigbajiogabor</span>
        </footer>
      </div>
    </div>
  );
}

function Field({ label, required, hint, children }) {
  return (
    <div style={styles.fieldWrap}>
      <label style={styles.label}>
        {label} {required && <span style={styles.req}>*</span>}
      </label>
      {hint && <p style={styles.hint}>{hint}</p>}
      {children}
    </div>
  );
}

function Option({ label, selected, onSelect }) {
  return (
    <button
      style={{ ...styles.optionBtn, ...(selected ? styles.optionBtnSelected : {}) }}
      onClick={onSelect}
    >
      {selected && <span style={styles.check}>✓ </span>}
      {label}
    </button>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    background: "#0a0a0f",
    fontFamily: "'Georgia', serif",
    position: "relative",
    overflow: "hidden",
    color: "#fff",
  },
  bgGlow1: {
    position: "fixed",
    top: "-200px",
    left: "-200px",
    width: "600px",
    height: "600px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255,102,0,0.15) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  bgGlow2: {
    position: "fixed",
    bottom: "-200px",
    right: "-100px",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(30,60,180,0.2) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  grain: {
    position: "fixed",
    inset: 0,
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
    pointerEvents: "none",
    opacity: 0.4,
  },
  wrapper: {
    maxWidth: "640px",
    margin: "0 auto",
    padding: "40px 20px 60px",
    position: "relative",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
    marginBottom: "36px",
  },
  badge: {
    display: "inline-block",
    background: "linear-gradient(135deg, #ff6600, #ff9900)",
    color: "#fff",
    fontFamily: "'Arial Black', sans-serif",
    fontSize: "11px",
    fontWeight: "900",
    letterSpacing: "3px",
    padding: "6px 16px",
    borderRadius: "4px",
    marginBottom: "16px",
  },
  logo: {
    fontSize: "13px",
    letterSpacing: "6px",
    color: "rgba(255,255,255,0.4)",
    marginBottom: "20px",
    fontFamily: "'Arial', sans-serif",
    fontWeight: "700",
  },
  headline: {
    fontSize: "clamp(36px, 8vw, 56px)",
    fontWeight: "900",
    lineHeight: "1.1",
    margin: "0 0 16px",
    fontFamily: "'Georgia', serif",
    color: "#fff",
  },
  accent: {
    color: "#ff6600",
    fontStyle: "italic",
  },
  sub: {
    fontSize: "16px",
    color: "rgba(255,255,255,0.65)",
    lineHeight: "1.6",
    margin: "0 0 20px",
    fontFamily: "'Arial', sans-serif",
  },
  orange: {
    color: "#ff6600",
  },
  pills: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    justifyContent: "center",
  },
  pill: {
    fontSize: "12px",
    padding: "4px 12px",
    borderRadius: "20px",
    border: "1px solid rgba(255,102,0,0.3)",
    color: "rgba(255,255,255,0.5)",
    fontFamily: "'Arial', sans-serif",
  },
  card: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "20px",
    padding: "32px 28px",
    backdropFilter: "blur(12px)",
  },
  stepRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "32px",
    position: "relative",
  },
  stepItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    flex: 1,
  },
  stepDot: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "13px",
    color: "rgba(255,255,255,0.4)",
    fontFamily: "'Arial', sans-serif",
    fontWeight: "700",
    transition: "all 0.3s",
  },
  stepDotActive: {
    background: "linear-gradient(135deg, #ff6600, #ff9900)",
    border: "none",
    color: "#fff",
    boxShadow: "0 0 20px rgba(255,102,0,0.4)",
  },
  stepDotDone: {
    background: "rgba(255,102,0,0.2)",
    border: "1px solid rgba(255,102,0,0.4)",
    color: "#ff6600",
  },
  stepLabel: {
    fontSize: "11px",
    color: "rgba(255,255,255,0.3)",
    fontFamily: "'Arial', sans-serif",
    textAlign: "center",
  },
  stepLabelActive: {
    color: "#ff9900",
  },
  formBody: {
    minHeight: "260px",
  },
  fields: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  fieldWrap: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "700",
    color: "#fff",
    fontFamily: "'Arial', sans-serif",
    letterSpacing: "0.3px",
  },
  req: {
    color: "#ff6600",
  },
  hint: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.4)",
    margin: "0",
    fontFamily: "'Arial', sans-serif",
    lineHeight: "1.5",
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "15px",
    fontFamily: "'Arial', sans-serif",
    outline: "none",
    boxSizing: "border-box",
    transition: "border 0.2s",
  },
  textarea: {
    width: "100%",
    padding: "14px 16px",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "15px",
    fontFamily: "'Arial', sans-serif",
    outline: "none",
    resize: "vertical",
    boxSizing: "border-box",
    lineHeight: "1.6",
  },
  charCount: {
    fontSize: "11px",
    color: "rgba(255,255,255,0.3)",
    textAlign: "right",
    fontFamily: "'Arial', sans-serif",
  },
  optionGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "8px",
  },
  optionRow: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  optionCol: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  optionBtn: {
    padding: "11px 14px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "8px",
    color: "rgba(255,255,255,0.6)",
    fontSize: "13px",
    fontFamily: "'Arial', sans-serif",
    cursor: "pointer",
    textAlign: "left",
    transition: "all 0.2s",
  },
  optionBtnSelected: {
    background: "rgba(255,102,0,0.15)",
    border: "1px solid rgba(255,102,0,0.5)",
    color: "#ff9900",
  },
  check: {
    color: "#ff6600",
    fontWeight: "700",
  },
  navRow: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "32px",
  },
  backBtn: {
    padding: "13px 24px",
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "10px",
    color: "rgba(255,255,255,0.6)",
    fontSize: "14px",
    fontFamily: "'Arial', sans-serif",
    cursor: "pointer",
  },
  nextBtn: {
    padding: "13px 32px",
    background: "linear-gradient(135deg, #ff6600, #ff9900)",
    border: "none",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "700",
    fontFamily: "'Arial', sans-serif",
    cursor: "pointer",
    boxShadow: "0 4px 20px rgba(255,102,0,0.35)",
  },
  submitBtn: {
    padding: "14px 32px",
    background: "linear-gradient(135deg, #ff6600, #ff9900)",
    border: "none",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "700",
    fontFamily: "'Arial', sans-serif",
    cursor: "pointer",
    boxShadow: "0 4px 24px rgba(255,102,0,0.4)",
    letterSpacing: "0.5px",
  },
  btnDisabled: {
    opacity: 0.4,
    cursor: "not-allowed",
    boxShadow: "none",
  },
  error: {
    color: "#ff4444",
    fontSize: "13px",
    fontFamily: "'Arial', sans-serif",
    marginTop: "12px",
    textAlign: "center",
  },
  tc: {
    fontSize: "11px",
    color: "rgba(255,255,255,0.25)",
    textAlign: "center",
    marginTop: "20px",
    fontFamily: "'Arial', sans-serif",
    lineHeight: "1.6",
  },
  success: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,102,0,0.2)",
    borderRadius: "20px",
    padding: "48px 32px",
    textAlign: "center",
  },
  successIcon: {
    fontSize: "56px",
    marginBottom: "20px",
  },
  successTitle: {
    fontSize: "28px",
    fontWeight: "900",
    margin: "0 0 16px",
    color: "#fff",
    fontFamily: "'Georgia', serif",
  },
  successText: {
    fontSize: "15px",
    color: "rgba(255,255,255,0.7)",
    lineHeight: "1.7",
    fontFamily: "'Arial', sans-serif",
    margin: "0 0 12px",
  },
  successNote: {
    fontSize: "14px",
    color: "#ff9900",
    fontStyle: "italic",
    fontFamily: "'Georgia', serif",
    margin: "0 0 24px",
  },
  dividerLine: {
    height: "1px",
    background: "rgba(255,255,255,0.08)",
    margin: "24px 0",
  },
  successBrand: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.3)",
    fontFamily: "'Arial', sans-serif",
    letterSpacing: "1px",
  },
  footer: {
    display: "flex",
    justifyContent: "center",
    gap: "24px",
    flexWrap: "wrap",
    marginTop: "40px",
    fontSize: "12px",
    color: "rgba(255,255,255,0.3)",
    fontFamily: "'Arial', sans-serif",
  },
};
