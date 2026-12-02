import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import '../styles/ServiceRequestsSection.css';

const STATUS_TABS = [
  { key: 'requested', label: 'Requested' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
];

export default function ServiceRequestsSection({
  bookings = [],
  onSimulatePayment,
  onBrowseServices,
}) {
  // Default filter is 'requested'
  const [statusFilter, setStatusFilter] = useState('requested');

  const getCountByStatus = (statusKey) =>
    bookings.filter((b) => (b.status || '').toLowerCase() === statusKey).length;

  const displayedBookings = bookings.filter(
    (b) => (b.status || '').toLowerCase() === statusFilter
  );

  const activeTabInfo =
    STATUS_TABS.find((t) => t.key === statusFilter) || STATUS_TABS[0];

  return (
    <div className="dashboard-section">
      <div className="requests-header-row">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <div>
            <span className="sub-title">YOUR SERVICE REQUESTS</span>
            <h2>
              {activeTabInfo.label} Bookings ({displayedBookings.length})
            </h2>
          </div>
        </div>

        {/* Status Filter Buttons (Default: Requested) */}
        <div
          className="requests-filter-group"
          role="tablist"
          aria-label="Filter service requests by status"
        >
          {STATUS_TABS.map((tab) => {
            const count = getCountByStatus(tab.key);
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={statusFilter === tab.key}
                className={`request-filter-btn ${
                  statusFilter === tab.key ? 'active' : ''
                }`}
                onClick={() => setStatusFilter(tab.key)}
              >
                {tab.label}
                <span className="request-filter-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {displayedBookings.length === 0 ? (
        <div className="requests-empty-card">
          <p>
            No <strong>{activeTabInfo.label.toLowerCase()}</strong> service
            requests found.
          </p>
          <button
            type="button"
            className="find-tech-btn"
            onClick={onBrowseServices}
          >
            Browse Services
          </button>
        </div>
      ) : (
        <div className="bookings-stack">
          {displayedBookings.map((b) => {
            const normalizedStatus = (b.status || '').toLowerCase();
            const isCompleted = normalizedStatus === 'completed';

            return (
              <div
                key={b.id}
                className={`active-booking-card ${
                  isCompleted ? 'completed-card' : ''
                }`}
              >
                <div className="active-booking-info">
                  <span className={`booking-badge ${normalizedStatus}`}>
                    {b.status}
                  </span>
                  <span className="service-tag">
                    • {b.service_category} ({b.booking_date} | {b.time_slot})
                  </span>
                  <h3>Technician: {b.technician_name}</h3>
                  <p>
                    <strong>Issue:</strong> {b.issue_description} —{' '}
                    <strong>Address:</strong> {b.customer_address}
                  </p>
                  <p style={{ marginTop: '0.35rem', fontSize: '0.85rem' }}>
                    Estimated Fee:{' '}
                    <strong>
                      Rs. {Number(b.estimated_amount).toLocaleString()}
                    </strong>{' '}
                    | Payment:{' '}
                    <strong
                      style={{
                        color:
                          b.payment_status === 'paid_simulated'
                            ? '#15803d'
                            : '#b45309',
                      }}
                    >
                      {b.payment_status === 'paid_simulated'
                        ? 'Paid (Simulated) ✓'
                        : 'Unpaid'}
                    </strong>
                  </p>
                </div>

                <div className="active-booking-actions">
                  {b.payment_status !== 'paid_simulated' &&
                    normalizedStatus !== 'cancelled' && (
                      <button
                        type="button"
                        className="book-now-btn"
                        onClick={() => onSimulatePayment(b.id)}
                      >
                        <CreditCard
                          size={15}
                          style={{ marginRight: '6px', verticalAlign: 'middle' }}
                        />
                        Pay Rs. {Number(b.estimated_amount).toLocaleString()}
                      </button>
                    )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}