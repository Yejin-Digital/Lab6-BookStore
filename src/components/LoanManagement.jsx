import { useState } from 'react';
import { nanoid } from 'nanoid';
import { Button } from './Button';
import './LoanManagement.css';

export default function LoanManagement({
  onClose,
  products,
  loans,
  onAddLoan,
}) {
  const [formData, setFormData] = useState({
    borrower: 'John Smith',
    bookId: '',
    period: 1,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.bookId) {
      const selectedBook = products.find((p) => p.id === formData.bookId);
      if (selectedBook) {
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + formData.period * 7);

        const newLoan = {
          id: nanoid(),
          borrower: formData.borrower,
          bookId: formData.bookId,
          bookTitle: selectedBook.title,
          period: formData.period,
          dueDate: dueDate.toLocaleDateString('en-US', {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric',
          }),
        };

        onAddLoan(newLoan);
        setFormData({
          borrower: 'John Smith',
          bookId: '',
          period: 1,
        });
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'period' ? parseInt(value) || 1 : value,
    }));
  };

  const availableBooks = products.filter(
    (product) => !loans.some((loan) => loan.bookId === product.id)
  );

  return (
    <div className="loan-management">
      <div className="header-loan-management">
        <h1>Manage Loans </h1>
        <Button $quit onClick={onClose}>
          Quit
        </Button>
      </div>

      {availableBooks.length === 0 ? (
        <p>There are no available loans.</p>
      ) : (
        <form onSubmit={handleSubmit} className="loan-form">
          <div className="form-group">
            <label htmlFor="borrower">Borrower:</label>
            <input
              type="text"
              id="borrower"
              name="borrower"
              value={formData.borrower}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="book">Book:</label>
            <select
              id="book"
              name="bookId"
              value={formData.bookId}
              onChange={handleChange}
              required
            >
              <option value="">Select a book</option>
              {availableBooks.map((book) => (
                <option key={book.id} value={book.id}>
                  {book.title} by {book.author}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="period">Loan period(in weeks):</label>
            <input
              type="number"
              id="period"
              name="period"
              value={formData.period}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <Button type="submit" $submit>
            Submit
          </Button>
        </form>
      )}

      <div className="loan-list-section">
        <h2>Currently on Loan</h2>
        {loans.length > 0 && (
          <div className="loan-list">
            {loans.map((loan) => {
              const book = products.find((p) => p.id === loan.bookId);
              return (
                <div key={loan.id} className="loan-item">
                  <p>
                    <strong>Borrower:</strong> {loan.borrower}
                  </p>
                  <p>
                    <strong>Book:</strong> {loan.bookTitle || book?.title}
                  </p>
                  <p>
                    <strong>Due date:</strong> {loan.dueDate}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
