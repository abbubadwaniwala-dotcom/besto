import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";

export default function NotFound() {
  return (
    <section className="not-found-page" aria-labelledby="not-found-title">
      <div className="not-found-copy">
        <span className="not-found-eyebrow">
          <span className="not-found-status-dot" /> Page not found
        </span>
        <p className="not-found-code">404</p>
        <h1 id="not-found-title">Looks like this shop has moved.</h1>
        <p className="not-found-description">
          We couldn’t find the page you were looking for. Let’s get you back to
          the neighborhood.
        </p>
        <div className="not-found-actions">
          <Link className="not-found-primary" to="/">
            <Icon name="home" />
            Back to home
          </Link>
          <Link className="not-found-secondary" to="/stores">
            Find a store <Icon name="arrow_forward" />
          </Link>
        </div>
        <p className="not-found-help">
          If you followed a link, it may be out of date.
        </p>
      </div>

      <div className="not-found-art" aria-hidden="true">
        <div className="not-found-orbit orbit-one" />
        <div className="not-found-orbit orbit-two" />
        <span className="art-spark spark-one">✳</span>
        <span className="art-spark spark-two">✳</span>
        <span className="art-spark spark-three">·</span>
        <div className="art-ground" />
        <div className="art-store">
          <div className="art-awning">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="art-store-front">
            <div className="art-store-window">
              <span />
              <span />
              <span />
            </div>
            <div className="art-store-door" />
          </div>
          <div className="art-store-sign">somewhere nearby</div>
        </div>
        <div className="art-pin">
          <span>
            <Icon name="location_on" />
          </span>
        </div>
        <div className="art-route route-one" />
        <div className="art-route route-two" />
        <div className="art-route-dot dot-one" />
        <div className="art-route-dot dot-two" />
      </div>
    </section>
  );
}
