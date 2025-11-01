import { Button } from './Button';
import './Menubar.css';

export default function Menubar({ filter, setFilter, categories, selected }) {
  return (
    <div className="menubar-content">
      <Button onClick={selected} $manageLoan>
        Manage Loan
      </Button>
      <div
        className="category"
        style={{ marginLeft: '10px', padding: '0.7rem' }}
      >
        <span style={{ marginRight: '1rem', fontWeight: '600' }}>
          Categories:
        </span>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All</option>
          {[...categories].map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
