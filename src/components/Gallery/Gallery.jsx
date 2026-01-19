import styles from './Gallery.module.css';

export default function Gallery({ items }) {
  return (
    <div className={styles.grid}>
      {items.map((it) => (
        <article key={it.id} className={styles.card}>
          <div className={styles.thumb} aria-label={it.title}>
            {/* 나중에 이미지 넣을 때:
                <img src={it.src} alt={it.title} />
              */}
            <div className={styles.placeholder}>IMAGE</div>
          </div>
          <div className={styles.meta}>
            <div className={styles.title}>{it.title}</div>
            {it.note ? <div className={styles.note}>{it.note}</div> : null}
          </div>
        </article>
      ))}
    </div>
  );
}
