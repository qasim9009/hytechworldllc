import styles from "../admin.module.css";

export default function Loading() {
  return (
    <div className={styles.wait} role="status">
      <span className="visuallyHidden">Loading</span>
      <span />
      <span />
      <span />
    </div>
  );
}
