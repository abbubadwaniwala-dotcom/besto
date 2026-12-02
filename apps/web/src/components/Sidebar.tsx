import { Icon } from "./Icon";
import { NavLink } from "react-router-dom";

const groups = [
  {
    title: "Main",
    links: [
      ["home", "Home", "/"],
      ["storefront", "Stores", "/stores"],
      ["category", "Categories", "/categories"],
      // ["map", "Map", "/map"],
    ],
  },
  {
    title: "Management",
    links: [
      ["person", "Profile", "/profile"],
      ["settings", "Settings", "/settings"],
    ],
  },
  {
    title: "Preferences",
    links: [["login", "Sign in", "/login"]],
  },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <Icon name="deployed_code" />
        </div>
        <div>
          <strong>besto</strong>
          {/* <small>v2.4 Enterprise</small> */}
        </div>
      </div>
      <nav aria-label="Main navigation" className="side-nav">
        {groups.map((group) => (
          <section className="nav-group" key={group.title}>
            <span className="nav-label">{group.title}</span>
            {group.links.map(([icon, label, path]) => (
              <NavLink
                end={path === "/"}
                className={({ isActive }) =>
                  `nav-link${isActive ? " active" : ""}`
                }
                to={path}
                key={label}
              >
                <Icon name={icon} />
                <span>{label}</span>
              </NavLink>
            ))}
          </section>
        ))}
      </nav>
      <div className="sync-status">
        <Icon name="cloud_sync" />
        <div>
          <strong>Cloud Sync</strong>
          <small>sync your data with cloud.</small>
        </div>
        <i />
      </div>
    </aside>
  );
}
