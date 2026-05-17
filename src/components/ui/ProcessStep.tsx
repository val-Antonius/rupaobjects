import styles from "./ProcessStep.module.css";

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
}

/** Satu langkah proses: nomor dekoratif besar + judul + deskripsi singkat */
export default function ProcessStep({ number, title, description }: ProcessStepProps) {
  return (
    <div className={styles.step}>
      <span className={styles.number}>{number}</span>
      <div className={styles.content}>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
