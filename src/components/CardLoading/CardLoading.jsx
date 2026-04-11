import styles from './CardLoading.module.css';

export default function CardLoading({ count = 1 }) {
  const loadingComp = (
    <div className={styles.spinner} data-testid="spinner">
      <div>
        <div className={styles.animate}></div>
      </div>{' '}
      <div>
        <div className={styles.animate}></div>
      </div>{' '}
      <div>
        <div className={styles.animate}></div>
      </div>
    </div>
  );
  const returnedComp = [];
  let i = 0;
  while (i < count) {
    returnedComp.push(loadingComp);
    i++;
  }
  return returnedComp;
}
