import styles from './Donation.module.css';

export default function Donation() {
  return (
    <section className={styles.wrap}>
      <h2 className={styles.h2}>Donation</h2>
      <p className={styles.p}>
        아직 결제 연결은 하지 않고, 안내 페이지 형태로만.
      </p>

      <div className={styles.box}>
        <div className={styles.placeholder}>QR / Link Placeholder</div>
        <div className={styles.small}>
          예: “Buy me a coffee”, “Tip jar”, 계좌/페이링크 등을 나중에 연결 가능
        </div>
      </div>
    </section>
  );
}
