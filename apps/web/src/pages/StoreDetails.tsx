import { Link, useParams } from "react-router-dom";
import { Icon } from "../components/Icon";
import NotFound from "./NotFound";
import { api, type DirectoryStore } from "../lib/api";
import { useQuery } from "@tanstack/react-query";

type StoreReview = { id: string; author: string; rating: number | string; body: string | null; created_at: string };

export default function StoreDetails() {
  const { storeId } = useParams();
  const storeQuery = useQuery({ queryKey: ["directory", "store", storeId], enabled: Boolean(storeId), queryFn: () => api<DirectoryStore & { reviewRecords?: StoreReview[] }>(`/stores/${encodeURIComponent(storeId!)}`) });
  const store = storeQuery.data ?? null;
  const loading = storeQuery.isPending;
  const notFound = storeQuery.isError;

  if (loading) return <div className="locator-page"><section className="panel">Loading store…</section></div>;
  if (notFound || !store) return <NotFound />;

  return (
    <div className="locator-page store-detail-page">
      <Link className="store-detail-back" to="/stores">
        <Icon name="arrow_back" /> Back to map
      </Link>

      <section className="store-detail-hero panel">
        <div className="store-detail-icon">
          <Icon name="storefront" />
        </div>
        <div className="store-detail-title">
          <span className="store-detail-category">{store.category}</span>
          <h1>{store.name}</h1>
          <div className="store-detail-meta">
            <span className="store-detail-rating">
              <Icon name="star" /> {Number(store.rating).toFixed(1)} / 10
              <small>({store.reviews.toLocaleString()} reviews)</small>
            </span>
            <span className={store.openNow ? "store-detail-open" : "store-detail-closed"}>
              <i /> {store.openNow ? "Open now" : "Closed now"}
            </span>
            <span>{store.code}</span>
          </div>
        </div>
        <a className="store-detail-call" href={`tel:${store.phone}`}>
          <Icon name="call" /> Call store
        </a>
      </section>

      <div className="store-detail-grid">
        <section className="panel store-detail-card">
          <div className="store-detail-section-heading">
            <span className="metric-icon indigo">
              <Icon name="info" />
            </span>
            <div>
              <h2>About this store</h2>
              <p>{store.status}</p>
            </div>
          </div>
          <div className="store-detail-facts">
            <div>
              <Icon name="location_on" />
              <span><strong>Address</strong>{store.address}</span>
            </div>
            <div>
              <Icon name="schedule" />
              <span><strong>Hours</strong>{store.hours}</span>
            </div>
            <div>
              <Icon name="call" />
              <span><strong>Phone</strong>{store.phone}</span>
            </div>
          </div>
        </section>

        <section className="panel store-detail-card">
          <div className="store-detail-section-heading">
            <span className="metric-icon blue">
              <Icon name="shopping_bag" />
            </span>
            <div>
              <h2>Store features</h2>
              <p>Services and information</p>
            </div>
          </div>
          <div className="store-detail-features">
            {store.features.map((feature) => (
              <span key={feature}><Icon name="check_circle" />{feature}</span>
            ))}
          </div>
          <div className="store-detail-distance">
            <Icon name="near_me" />
            {Number(store.latitude).toFixed(4)}, {Number(store.longitude).toFixed(4)}
          </div>
        </section>
      </div>

      <section className="store-reviews-section">
        <div className="directory-heading">
          <div><h2>Customer reviews</h2><span>{store.reviewRecords?.length ?? 0} reviews</span></div>
        </div>
        {store.reviewRecords?.length ? (
          <div className="reviews-grid">
            {store.reviewRecords.map((review) => (
              <article className="review-card panel" key={review.id}>
                <div className="review-card-top">
                  <h3>{review.author}</h3>
                  <span className="review-rating"><Icon name="star" /> {Number(review.rating).toFixed(1)}</span>
                </div>
                <p>{review.body || "No written comment."}</p>
                <time dateTime={review.created_at}>{new Date(review.created_at).toLocaleDateString()}</time>
              </article>
            ))}
          </div>
        ) : <div className="empty-stores panel">No reviews for this store yet.</div>}
      </section>
    </div>
  );
}
