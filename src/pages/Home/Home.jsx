import { Link } from 'react-router-dom';
import styles from './Home.module.css';

export default function Home() {
  return (
    <section className={styles.wrap}>
      <div className={styles.hero}>
        <div className={styles.kicker}>ILLUSTRATION / TATTOO</div>
        <h1 className={styles.h1}>Minimal booking site for an artist.</h1>
        <p className={styles.p}>
          그림 작업이 메인인 아티스트 소개 + 타투는 예시 중심. 예약은 이메일로
          간단히.
        </p>

        <div className={styles.actions}>
          <Link to="/work" className={styles.primary}>
            View Work
          </Link>
          <Link to="/booking" className={styles.secondary}>
            Book
          </Link>
        </div>
      </div>

      <div className={styles.noteBox}>
        <div className={styles.noteTitle}>Quick info</div>
        <ul className={styles.list}>
          <li>Location: Osaka / (add)</li>
          <li>Style: (add)</li>
          <li>Availability: (add)</li>
        </ul>
      </div>
    </section>
  );
}
