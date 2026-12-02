import { Icon } from "./Icon";

export function WelcomeHero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow-pill">
          <i /> Workspace OS <b>•</b> Morning Digest
        </span>
        <h1>
          Hello, Sarah <span className="wave">👋</span>
        </h1>
        <p>
          Welcome to your workspace. Explore your projects and analytics from
          the navigation menu on the left, or jump directly into today's flow
          below.
        </p>
      </div>
      <div className="status-pills">
        <span className="status-pill mint">
          <Icon name="task_alt" />3 tasks pending today
        </span>
        <span className="status-pill lilac">
          <i />
          System: All systems nominal
        </span>
        <span className="status-pill blue">
          <Icon name="update" />
          Sync completed 4m ago
        </span>
      </div>
      <div className="hero-actions">
        <button className="button primary">
          <Icon name="add" />
          Create New Task
        </button>
        <button className="button secondary">
          <Icon name="folder_open" />
          Browse Workspace
        </button>
      </div>
    </section>
  );
}
