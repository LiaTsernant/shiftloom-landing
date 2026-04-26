// No 'use client' needed — this component only renders static HTML,
// so Next.js runs it on the server for faster page loads.
export default function HeroSection() {
  // Show today's date in the mock "brief" card (e.g. "July 14") to make it feel live.
  const now = new Date();
  const date = now.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

  return (
    <section className="sl-hero">

      <div className="sl-hero-left">
        <div className="sl-hero-left-inner">
          <h1 className="sl-hero-h1">
            Know What's<br />Breaking
            <span className="accent">
              <span className="highlight">Before It Does</span>
            </span>
          </h1>
          <h2 className="sl-hero-h2">
            <span className="highlight">Predictive</span> risk intelligence
            <br />for CEOs &amp; Execs
          </h2>
        </div>
      </div>

      <div className="sl-hero-right">
        <div className="sl-brief">

          <div className="sl-brief-header">
            <div className="sl-brief-date">{date}</div>
            <div className="sl-brief-sources">
              Slack<span>·</span>Notion<span>·</span>Jira<span>·</span>+4
            </div>
          </div>

          <div className="sl-signals">

            <div className="sl-signal-row">
              <div className="sl-bar" />
              <div className="sl-signal-body">
                <div className="sl-signal-text">
                  Resignation signal across Slack and Notion; no retention action logged anywhere
                </div>
              </div>
            </div>

            <div className="sl-signal-row">
              <div className="sl-bar warning" />
              <div className="sl-signal-body">
                <div className="sl-signal-text">
                  GTM hiring frozen in Notion but eng spend continues — $52k/month misalignment untracked
                </div>
              </div>
            </div>

            <div className="sl-signal-row">
              <div className="sl-bar monitor" />
              <div className="sl-signal-body">
                <div className="sl-signal-text">
                  3 open Jira epics require a senior ML engineer — hiring plan shows role paused indefinitely
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
