import Map from "../components/Map";
import ControlPanel from "../components/ControlPanel";

export default function Home() {
  return (
    <div className="locator-page">
      <section className="locator-heading">
        <div className="locator-title">
          <div className="locator-kicker">
            <span>Retail workspace</span>
            <b>•</b> Indore, Madhya Pradesh
          </div>
          <h1>
            Good morning, Sarah
          </h1>
          <p>Your neighborhood retail directory, organized in one place.</p>
        </div>
      </section>

      <ControlPanel />

      <Map />

    </div>
  );
}
