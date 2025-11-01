import { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import NewBook from './components/NewBook';
import BookListCard from './components/BookListCard';
import Modal from './components/Modal';
import ProductForm from './components/ProductForm';
import { Button } from './components/Button';
import Menubar from './components/Menubar';
import LoanManagement from './components/LoanManagement';

function App() {
  const [products, setProducts] = useState(() => {
    // localStorage에서 데이터 로드
    const storedProducts = localStorage.getItem('bookstore-products');
    return storedProducts ? JSON.parse(storedProducts) : [];
  });
  const [filter, setFilter] = useState('');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const editModalRef = useRef(null);
  const [showLoanManagement, setShowLoanManagement] = useState(false);
  const [loans, setLoans] = useState(() => {
    // localStorage에서 대출 데이터 로드
    const storedLoans = localStorage.getItem('bookstore-loans');
    return storedLoans ? JSON.parse(storedLoans) : [];
  });

  // products가 변경될 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem('bookstore-products', JSON.stringify(products));
  }, [products]);

  // loans가 변경될 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem('bookstore-loans', JSON.stringify(loans));
  }, [loans]);

  // products가 변경될 때 존재하지 않는 책의 loan 자동 정리
  useEffect(() => {
    const productIds = new Set(products.map((p) => p.id));
    const validLoans = loans.filter((loan) => productIds.has(loan.bookId));
    if (validLoans.length !== loans.length) {
      setLoans(validLoans);
    }
  }, [products]);

  const categories = new Set(
    products
      .filter((product) => product && product.category)
      .map((product) => product.category)
  );

  function addProduct(product) {
    setProducts([...products, product]);
  }

  function deleteProduct(id) {
    const updatedProducts = products.filter((product) => product.id !== id);
    setProducts(updatedProducts);
    // 해당 책과 연결된 loan 정보도 함께 삭제
    const updatedLoans = loans.filter((loan) => loan.bookId !== id);
    setLoans(updatedLoans);
  }

  function updateProduct(updatedProduct) {
    const updatedProducts = products.map((product) => {
      if (product.id === updatedProduct.id) return updatedProduct;
      else return product;
    });
    setProducts(updatedProducts);
  }

  const handleProductSelect = (productId) => {
    setSelectedProductId(productId);
  };

  const handleEdit = () => {
    if (selectedProductId) {
      const productToEdit = products.find((p) => p.id === selectedProductId);
      if (productToEdit) {
        setEditingProduct(productToEdit);
      }
    }
  };

  const handleDelete = () => {
    if (selectedProductId) {
      deleteProduct(selectedProductId);
      setSelectedProductId(null);
    }
  };

  const handleCloseEditModal = () => {
    setEditingProduct(null);
    setSelectedProductId(null); // 선택 상태 해제
  };

  const handleLoanManagementToggle = () => {
    setShowLoanManagement(!showLoanManagement);
  };

  const addLoan = (loan) => {
    setLoans([...loans, loan]);
  };

  // 특정 책이 대출 중인지 확인하는 함수
  const isBookOnLoan = (bookId) => {
    return loans.some((loan) => loan.bookId === bookId);
  };

  // 편집 모달 자동 열기
  useEffect(() => {
    if (editingProduct && editModalRef.current) {
      editModalRef.current.showModal();
    }
  }, [editingProduct]);

  // dialog 닫기 이벤트 처리 (ESC 키나 배경 클릭 시)
  useEffect(() => {
    const dialog = editModalRef.current;
    if (dialog) {
      const handleClose = () => {
        handleCloseEditModal();
      };
      dialog.addEventListener('close', handleClose);
      return () => {
        dialog.removeEventListener('close', handleClose);
      };
    }
  }, [editingProduct]);

  const displayedProducts =
    filter === ''
      ? products.filter((product) => product)
      : products.filter(
          (product) =>
            product && product.category && product.category === filter
        );

  return (
    <div className="app">
      <Header />
      <section>
        {showLoanManagement ? (
          <LoanManagement
            onClose={handleLoanManagementToggle}
            products={products}
            loans={loans}
            onAddLoan={addLoan}
          />
        ) : (
          <>
            <Menubar
              filter={filter}
              setFilter={setFilter}
              categories={categories}
              selected={handleLoanManagementToggle}
            />
            <div className="content">
              <div className="buttons">
                <NewBook add={addProduct} />
                <Button $edit onClick={handleEdit}>
                  Edit
                </Button>
                <Button $delete onClick={handleDelete}>
                  Delete
                </Button>
              </div>
              <div className="books">
                {displayedProducts.map((product) => (
                  <BookListCard
                    key={product.id}
                    id={product.id}
                    title={product.title}
                    image={product.image}
                    author={product.author}
                    isSelected={selectedProductId === product.id}
                    onSelect={handleProductSelect}
                    isOnLoan={isBookOnLoan(product.id)}
                  />
                ))}
              </div>
            </div>
            {/* Edit Modal */}
            {editingProduct && (
              <dialog ref={editModalRef}>
                <ProductForm
                  product={editingProduct}
                  add={updateProduct}
                  onClose={handleCloseEditModal}
                />
              </dialog>
            )}
          </>
        )}
      </section>
      <Footer />
    </div>
  );
}

export default App;
