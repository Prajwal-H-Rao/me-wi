import { Loading as MeWiLoading } from "@prajwalrao/me-wi";
import styles from "./loading.module.css";

export default function LoadingPage() {
  return (
    <main className={styles.loadingPage} data-theme="portfolio" aria-busy="true">
      <div className={styles.status} role="status" aria-live="polite">
        <MeWiLoading kind="dots" color="primary" theme="portfolio" />
        <span>Loading portfolio</span>
      </div>
    </main>
  );
}
