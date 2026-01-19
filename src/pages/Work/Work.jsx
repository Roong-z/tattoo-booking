import { useMemo, useState } from 'react';
import styles from './Work.module.css';
import Gallery from '../../components/Gallery/Gallery.jsx';

export default function Work() {
  const [tab, setTab] = useState('art'); // 'art' | 'tattoo'

  const artItems = useMemo(
    () => [
      { id: 'a1', title: 'Art 01', note: 'Graphite / paper' },
      { id: 'a2', title: 'Art 02', note: 'Digital' },
      { id: 'a3', title: 'Art 03', note: 'Mixed media' },
      { id: 'a4', title: 'Art 04' },
      { id: 'a5', title: 'Art 05' },
      { id: 'a6', title: 'Art 06' },
    ],
    []
  );

  const tattooItems = useMemo(
    () => [
      { id: 't1', title: 'Tattoo 01', note: 'Fine line' },
      { id: 't2', title: 'Tattoo 02', note: 'Flash' },
      { id: 't3', title: 'Tattoo 03' },
      { id: 't4', title: 'Tattoo 04' },
    ],
    []
  );

  return (
    <section>
      <div className={styles.head}>
        <h2 className={styles.h2}>Work</h2>
        <p className={styles.p}>
          그림 작업이 메인. 타투는 예시/레퍼런스 중심으로.
        </p>

        <div className={styles.tabs}>
          <button
            className={
              tab === 'art' ? `${styles.tab} ${styles.active}` : styles.tab
            }
            onClick={() => setTab('art')}
            type="button"
          >
            Art (Main)
          </button>
          <button
            className={
              tab === 'tattoo' ? `${styles.tab} ${styles.active}` : styles.tab
            }
            onClick={() => setTab('tattoo')}
            type="button"
          >
            Tattoo (Examples)
          </button>
        </div>
      </div>

      {tab === 'art' ? (
        <Gallery items={artItems} />
      ) : (
        <Gallery items={tattooItems} />
      )}
    </section>
  );
}
