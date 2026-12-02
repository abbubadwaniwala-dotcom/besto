import { Icon } from "./Icon";

const teammates = [
  {
    name: "Elena Rostova",
    role: "Lead Architect",
    state: "Editing",
    image: "photo-1580489944761-15a19d654956",
  },
  {
    name: "Marcus Chen",
    role: "Staff DevSec",
    state: "Reviewing",
    image: "photo-1500648767791-00dcc994a43e",
  },
  {
    name: "Devon Vance",
    role: "VP Engineering",
    state: "Idle",
    image: "photo-1534528741775-53994a69daeb",
  },
];

export function WorkspaceAndTeam() {
  return (
    <section className="context-grid">
      <article className="panel workspace-panel">
        <div className="section-heading">
          <div>
            <span className="overline">Enterprise Workspace</span>
            <h2>Central Hub &amp; Global Operations</h2>
          </div>
          <span className="location-tag">HQ • Tier 4 DC</span>
        </div>
        <div className="hq-image">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1500&h=720&fit=crop"
            alt="Modern technology operations center with a bright open office"
          />
          <div className="image-caption">
            <span>Active Headquarters</span>
            <strong>Seattle Tech Center • Primary Gateway</strong>
          </div>
        </div>
        <footer className="workspace-footer">
          <div>
            <span>
              <Icon name="bolt" />
              Real-time Sync Active
            </span>
            <span>
              <Icon name="security" />
              Zero-Trust Enforced
            </span>
          </div>
          <button>Configuration Details</button>
        </footer>
      </article>
      <article className="panel team-panel">
        <div className="team-heading">
          <h2>Team Online</h2>
          <span>6 Active</span>
        </div>
        <p>Collaborators currently modifying shared workspaces.</p>
        <div className="teammates">
          {teammates.map((person) => (
            <div className="teammate" key={person.name}>
              <div className="person">
                <span className="avatar-wrap">
                  <img
                    src={`https://images.unsplash.com/${person.image}?w=96&h=96&fit=crop&crop=faces`}
                    alt=""
                  />
                  <i />
                </span>
                <span>
                  <strong>{person.name}</strong>
                  <small>{person.role}</small>
                </span>
              </div>
              <code>{person.state}</code>
            </div>
          ))}
        </div>
        <button className="invite-button">
          <Icon name="group_add" />
          Invite Team Member
        </button>
      </article>
    </section>
  );
}
