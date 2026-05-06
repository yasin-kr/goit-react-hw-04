import css from "./App.module.css";
import SearchBar from "../SearchBar/SearchBar";
import ImageGallery from "../ImageGallery/ImageGallery.jsx";
import ErrorMessage from "../ErrorMessage/ErrorMessage.jsx";
import LoadMoreBtn from "../LoadMoreBtn/LoadMoreBtn.jsx";
import ImageModal from "../ImageModal/ImageModal.jsx";
import Loader from "../Loader/Loader.jsx";
import { useState } from "react";
import { fetchImages } from "../../image-api.js";

function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleSearch = async (value) => {
    try {
      setLoading(true);
      setError(false);
      setQuery(value);
      setPage(1);

      const data = await fetchImages(value);
      setImages(data.results);
      setTotalPages(data.total_pages);
    } catch {
      setError(true);
      setImages([]);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async () => {
    try {
      setLoading(true);
      setError(false);

      const nextPage = page + 1;
      const data = await fetchImages(query, nextPage);

      setImages((prevImages) => [...prevImages, ...data.results]);
      setPage(nextPage);
      setTimeout(() => {
        window.scrollBy({ top: 360, behavior: "smooth" });
      }, 100);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const hasImages = images.length > 0;
  const showLoadMore = hasImages && page < totalPages && !loading;

  return (
    <>
      <SearchBar onSubmit={handleSearch} />
      <main className={css.main}>
        {error && <ErrorMessage />}
        {!error && hasImages && (
          <ImageGallery images={images} onImageClick={openModal} />
        )}
        {!error && loading && <Loader />}
        {!error && showLoadMore && <LoadMoreBtn onClick={handleLoadMore} />}
      </main>
      <ImageModal
        image={selectedImage}
        isOpen={selectedImage !== null}
        onClose={closeModal}
      />
    </>
  );
}

export default App;
