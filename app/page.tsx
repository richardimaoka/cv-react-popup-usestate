import styles from "./page.module.css";
import Image from "next/image";

export default function Home() {
  return (
    <div className={styles.page}>
      <Image
        src="/images/cat.webp"
        alt="Cat"
        className={styles.imageContainer}
        width={480}
        height={800} // This will be overridden by CSS
      />
    </div>
  );
}
