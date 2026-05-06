# Image Search Gallery

A responsive image search application built with React and Vite. The app searches Unsplash by keyword, displays the results in a gallery, supports pagination with a load-more flow, and opens selected images in an accessible modal preview.

## Features

- Search photos by keyword through the Unsplash API
- Empty search validation with toast notifications
- Responsive image gallery with hover states
- Load more button with paginated results
- Loading and error states
- Image modal with a dark overlay
- Modal closes with `Esc` or by clicking outside the content
- API key stored through a Vite environment variable

## Tech Stack

- React
- Vite
- Axios
- React Modal
- React Hot Toast
- React Spinners
- CSS Modules

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root and add your Unsplash access key:

```env
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Project Structure

```txt
src/
  components/
    App/
    ErrorMessage/
    ImageCard/
    ImageGallery/
    ImageModal/
    LoadMoreBtn/
    Loader/
    SearchBar/
  image-api.js
  index.css
  main.jsx
```

Each UI component has its own folder with a JSX file and a CSS module file.

## Environment Variables

The Unsplash key is read from:

```txt
VITE_UNSPLASH_ACCESS_KEY
```

When deploying to Vercel, add the same variable in the project environment settings. The local `.env` file is ignored by Git.

## API

The app uses the Unsplash `search/photos` endpoint. Gallery thumbnails use the `small` image URL, while the modal preview uses the `regular` image URL.
