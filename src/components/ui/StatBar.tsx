import styles from "./StatBar.module.css";

interface StatBarProps {
  label: string;
  value: string;
}

export default function StatBar({ label, value }: StatBarProps) {
  return (
    <div className={styles.statBar}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
    </div>
  );
}
