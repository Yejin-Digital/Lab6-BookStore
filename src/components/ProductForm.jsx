import { useState } from 'react';
import { nanoid } from 'nanoid';
import './ProductForm.css';

//function ProductForm({ onAddBook, onClose }) {
//  const [formData, setFormData] = useState({
//   author: '',
//    url: '',
//  });

//  const handleChange = (e) => {
//    const { name, value } = e.target;
//    setFormData((prev) => ({
//      ...prev,
//      [name]: value,
//    }));
//  };

//  const handleSubmit = (e) => {
//    e.preventDefault();
//    if (formData.author && formData.url) {
//      onAddBook(formData);
//      setFormData({ author: '', url: '' }); // 폼 초기화
//      onClose(); // 모달 닫기
//    }
//  };

function ProductForm({ product, add, onClose }) {
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);

    add({
      title: data.get('title'),
      author: data.get('author'),
      publisher: data.get('publisher'),
      year: data.get('pu-year'),
      language: data.get('language'),
      price: data.get('pr-price'),
      pages: data.get('pages'),
      image: data.get('image'),
      category: data.get('publisher'), // Publisher를 category로 사용
      id: product?.id || nanoid(),
    });

    e.target.reset();

    // 모달 닫기
    if (onClose) {
      onClose();
    }
  }

  return (
    <div className="form-container">
      <h2>{product ? 'Edit Book' : 'Add Book'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-control">
          <label>Title</label>
          <input
            name="title"
            type="text"
            placeholder="Book title..."
            defaultValue={product?.title}
          />
        </div>
        <div className="form-control">
          <label>Author</label>
          <input
            name="author"
            type="text"
            placeholder="Author"
            defaultValue={product?.author}
          />
        </div>
        <div className="form-control">
          <label>Publisher</label>
          <input
            name="publisher"
            type="text"
            placeholder="Publisher"
            defaultValue={product?.publisher}
          />
        </div>
        <div className="form-control">
          <label>Publication Year</label>
          <input name="pu-year" type="number" defaultValue={product?.year} />
        </div>
        <div className="form-control">
          <label>Language</label>
          <input
            name="language"
            type="text"
            placeholder="Language"
            defaultValue={product?.language}
          />
        </div>
        <div className="form-control">
          <label>Price</label>
          <input
            name="pr-price"
            type="text"
            placeholder="Price"
            defaultValue={product?.price}
          />
        </div>
        <div className="form-control">
          <label>Pages</label>
          <input name="pages" type="number" defaultValue={product?.pages} />
        </div>
        <div className="form-control">
          <label>URL (book cover)</label>
          <input
            name="image"
            type="text"
            placeholder="https://..."
            defaultValue={product?.image}
          />
        </div>
        <button type="submit" id="btn-primary">
          Save
        </button>
      </form>
    </div>
  );
}

export default ProductForm;
