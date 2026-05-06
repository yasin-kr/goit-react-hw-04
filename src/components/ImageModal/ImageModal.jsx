import Modal from "react-modal";
import css from "./ImageModal.module.css";

Modal.setAppElement("#root");

const ImageModal = ({ image, isOpen, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className={css.modal}
      overlayClassName={css.overlay}
      contentLabel="Image preview"
    >
      {image && (
        <img
          className={css.image}
          src={image.urls.regular}
          alt={image.alt_description || image.description || "Selected image"}
        />
      )}
    </Modal>
  );
};

export default ImageModal;
