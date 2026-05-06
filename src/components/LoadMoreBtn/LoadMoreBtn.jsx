import css from "./LoadMoreBtn.module.css";

const LoadMoreBtn = ({ onClick }) => {
  return (
    <div className={css.wrapper}>
      <button className={css.button} type="button" onClick={onClick}>
        Daha Fazla Yükle
      </button>
    </div>
  );
};

export default LoadMoreBtn;
