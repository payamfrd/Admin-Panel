import styles from "./Pagination.module.css";

const Pagination = ({ page, totalPages, changeHandler }) => {
  const getPages = () => {
    const pages = [];

    if (totalPages <= 5) {
      // اگر صفحات کم هستند، همه نمایش داده شود
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      // همیشه صفحه اول
      pages.push(1);

      // فاصله بین صفحه اول و صفحه فعلی
      if (page > 3) pages.push("...");

      // نمایش صفحات اطراف صفحه فعلی
      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      // فاصله بین آخرین صفحه و صفحه فعلی
      if (page < totalPages - 2) pages.push("...");

      // همیشه آخرین صفحه
      pages.push(totalPages);
    }

    return pages;
  };

  const prevHandler = () => {
    if (page > 1) changeHandler(page - 1);
  };

  const nextHandler = () => {
    if (page < totalPages) changeHandler(page + 1);
  };

  return (
    <div className={styles.container}>
      <button onClick={prevHandler} disabled={page === 1} className={styles.handlerBtn}>
        قبلی
      </button>

      {getPages().map((p, idx) =>
        p === "..." ? (
          <span key={idx} className={styles.ellipsis}>
            ...
          </span>
        ) : (
          <button
            key={idx}
            className={page === p ? styles.active : ""}
            onClick={() => changeHandler(p)}
          >
            {p}
          </button>
        )
      )}

      <button onClick={nextHandler} disabled={page === totalPages} className={styles.handlerBtn}>
        بعدی
      </button>
    </div>
  );
};

export default Pagination;
