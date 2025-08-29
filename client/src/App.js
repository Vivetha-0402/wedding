import React, { useState, useEffect } from 'react';
import axios from 'axios';
import VendorTabs from './components/VendorTabs';
import FilterPanel from './components/FilterPanel';
import VendorList from './components/VendorList';
import ViewToggle from './components/ViewToggle';
import Pagination from './components/Pagination';

function App() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [activeType, setActiveType] = useState('Planner');
  const [filters, setFilters] = useState({
    locality: '', minPrice: '', maxPrice: '', minRating: '', minReviews: '', award: false
  });
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [view, setView] = useState('grid');

  useEffect(() => {
    const fetchVendors = async () => {
      setLoading(true);
      try {
        const res = await axios.get('/api/vendors', {
          params: { type: activeType, ...filters, page, limit, view }
        });
        setVendors(res.data.results);
        setTotal(res.data.total);
      } catch (err) {
        console.error("API Error", err);
      }
      setLoading(false);
    };
    fetchVendors();
  }, [activeType, filters, page]);

  return (
    <div className="app">
      <header className="header">
        <h1># Wedding Planners
            
        </h1>
        <p>Showing {total} results as per your search criteria</p>
        <ViewToggle view={view} onViewChange={setView} />
      </header>

      <VendorTabs activeType={activeType} onTypeChange={setActiveType} />
      
      <div className="main-content">
        <FilterPanel onFilter={setFilters} />
        <VendorList vendors={vendors} loading={loading} view={view} />
      </div>

      <Pagination
        page={page}
        pages={Math.ceil(total / limit)}
        onPageChange={setPage}
      />
    </div>
  );
}

export default App;