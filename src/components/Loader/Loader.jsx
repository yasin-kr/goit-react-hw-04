import { DotLoader } from "react-spinners";
import css from "./Loader.module.css";

const Loader = () => {
  return (
    <div className={css.wrapper}>
      <DotLoader color="#1c352d" />
    </div>
  );
};

export default Loader;
