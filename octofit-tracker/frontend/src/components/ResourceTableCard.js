import { useCallback, useEffect, useMemo, useState } from 'react';

const apiBase = process.env.REACT_APP_CODESPACE_NAME
  ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api`
  : 'http://localhost:8000/api';

function pickField(item, candidates) {
  for (const key of candidates) {
    if (item?.[key] !== undefined && item?.[key] !== null && item?.[key] !== '') {
      return String(item[key]);
    }
  }

  return '-';
}

function ResourceTableCard({ title, resourcePath, logPrefix, primaryFields, secondaryFields }) {
  const endpoint = `${apiBase}/${resourcePath}/`;
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      console.log(`[${logPrefix}] Fetch endpoint:`, endpoint);

      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      console.log(`[${logPrefix}] Fetched data:`, data);

      const normalized = Array.isArray(data) ? data : data?.results ?? [];
      setItems(normalized);
    } catch (err) {
      console.error(`[${logPrefix}] Fetch error:`, err);
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [endpoint, logPrefix]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return items;
    }

    return items.filter(item => JSON.stringify(item).toLowerCase().includes(normalizedQuery));
  }, [items, query]);

  return (
    <section className="resource-card card shadow-sm border-0">
      <div className="card-body">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
          <h2 className="h4 fw-semibold mb-0">{title}</h2>
          <a
            className="link-primary small"
            href={endpoint}
            target="_blank"
            rel="noreferrer"
          >
            REST Endpoint
          </a>
        </div>

        <form
          className="row g-2 mb-3"
          onSubmit={event => {
            event.preventDefault();
          }}
        >
          <div className="col-md-8">
            <label htmlFor={`${resourcePath}-search`} className="form-label fw-semibold">
              Search data
            </label>
            <input
              id={`${resourcePath}-search`}
              type="search"
              className="form-control"
              placeholder={`Filter ${title.toLowerCase()} data...`}
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
          </div>
          <div className="col-md-4 d-flex align-items-end gap-2">
            <button
              type="button"
              className="btn btn-outline-secondary w-100"
              onClick={() => setQuery('')}
            >
              Clear
            </button>
            <button type="button" className="btn btn-primary w-100" onClick={fetchData}>
              Refresh
            </button>
          </div>
        </form>

        {loading && <div className="alert alert-info">Loading data...</div>}
        {error && <div className="alert alert-danger">Error: {error}</div>}

        {!loading && !error && (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col" style={{ width: '90px' }}>
                    ID
                  </th>
                  <th scope="col">Primary</th>
                  <th scope="col">Secondary</th>
                  <th scope="col" style={{ width: '140px' }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center text-muted py-4">
                      No data found.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item, index) => (
                    <tr key={item.id ?? `${resourcePath}-${index}`}>
                      <td>{item.id ?? '-'}</td>
                      <td>{pickField(item, primaryFields)}</td>
                      <td className="text-break">{pickField(item, secondaryFields)}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => setSelectedItem(item)}
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedItem && (
        <>
          <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-modal="true">
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h3 className="h5 modal-title mb-0">{title} Details</h3>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={() => setSelectedItem(null)}
                  />
                </div>
                <div className="modal-body">
                  <pre className="bg-light rounded p-3 mb-0" style={{ whiteSpace: 'pre-wrap' }}>
                    {JSON.stringify(selectedItem, null, 2)}
                  </pre>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setSelectedItem(null)}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" onClick={() => setSelectedItem(null)} />
        </>
      )}
    </section>
  );
}

export default ResourceTableCard;
