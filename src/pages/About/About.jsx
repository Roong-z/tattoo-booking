import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.wrap}>
      <h2 className={styles.h2}>About</h2>
      <p className={styles.p}>
        여기에 “짧고 강한” 소개를 넣으면 돼. 예: 라인드로잉 기반의 아트워크를
        주로 하고, 타투는 선택적으로 진행합니다.
      </p>

      <div className={styles.box}>
        <div className={styles.label}>Artist statement</div>
        <p className={styles.p2}>
          미니멀, 텍스처, 감정선. (원하는 키워드 3~5개)
        </p>
      </div>
    </section>
  );
}
