import styles from "./SectionIntro.module.css";

interface SectionIntroProps {
  title: string;
  subtitle?: string;
}

export default function SectionIntro({ title, subtitle }: SectionIntroProps) {
  return (
    <div className={styles.intro}>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
