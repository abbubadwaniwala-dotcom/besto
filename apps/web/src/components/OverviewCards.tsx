import { Icon } from "./Icon";

function CardFooter({ caption, link }: { caption: string; link: string }) {
  return (
    <footer className="card-footer">
      <span>{caption}</span>
      <a href="#">
        {link}
        <Icon name="arrow_forward" />
      </a>
    </footer>
  );
}

export function OverviewCards() {
  return (
    <section className="overview-grid" aria-label="Workspace overview">
      <article className="panel overview-card">
        <div className="card-content">
          <div className="card-top">
            <span className="feature-icon">
              <Icon name="checklist" />
            </span>
            <code className="tag">Sprint 24</code>
          </div>
          <div>
            <h2>Active Tasks</h2>
            <p>High priority items requiring review</p>
          </div>
          <div className="task-list">
            {[
              ["Q3 Infrastructure Security Audit", "Due 2PM", "urgent"],
              ["Update Multi-Region Latency SLA", "Today", ""],
              ["Onboard Senior ML Ops Engineer", "Tomorrow", ""],
            ].map(([task, due, style]) => (
              <div className="task-row" key={task}>
                <span>{task}</span>
                <code className={style}>{due}</code>
              </div>
            ))}
          </div>
        </div>
        <CardFooter caption="3 remaining out of 11" link="View Board" />
      </article>
      <article className="panel overview-card">
        <div className="card-content">
          <div className="card-top">
            <span className="feature-icon blue-icon">
              <Icon name="ssid_chart" />
            </span>
            <span className="tag success">+14.2%</span>
          </div>
          <div>
            <h2>Execution Velocity</h2>
            <p>Cross-team deployment throughput</p>
          </div>
          <div className="uptime">
            <div>
              <strong>99.98%</strong>
              <code>Global Uptime</code>
            </div>
            <svg
              viewBox="0 0 100 30"
              preserveAspectRatio="none"
              aria-label="Uptime trend"
              role="img"
            >
              <path
                d="M0 26 12 20 24 24 36 15 48 18 60 8 72 12 84 4 100 2V30H0Z"
                fill="currentColor"
                opacity=".1"
              />
              <path
                d="M0 26 12 20 24 24 36 15 48 18 60 8 72 12 84 4 100 2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        <CardFooter caption="Edge nodes stable" link="Analytics" />
      </article>
      <article className="panel overview-card">
        <div className="card-content">
          <div className="card-top">
            <span className="feature-icon">
              <Icon name="deployed_code" />
            </span>
            <code className="tag plain-tag">v2.4 Live</code>
          </div>
          <div>
            <h2>Recent Projects</h2>
            <p>Pinned workspaces and assets</p>
          </div>
          <div className="project-list">
            <a href="#">
              <Icon name="layers" />
              <span>
                <strong>Atlas Cloud Migration</strong>
                <small>Updated 12m ago</small>
              </span>
            </a>
            <a href="#">
              <Icon name="dataset" />
              <span>
                <strong>Telemetry Pipeline V3</strong>
                <small>Updated 1h ago</small>
              </span>
            </a>
          </div>
        </div>
        <CardFooter caption="8 active pipelines" link="All Projects" />
      </article>
    </section>
  );
}
