import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/ServiceRequestsSection.css';

const STATUS_TABS = [
  { key: 'requested', labelKey: 'reqTabRequested' },
  { key: 'accepted', labelKey: 'reqTabAccepted' },
  { key: 'in_progress', labelKey: 'reqTabInProgress' },
  { key: 'completed', labelKey: 'reqTabCompleted' },
  { key: 'cancelled', labelKey: 'reqTabCancelled' },
];

export default function ServiceRequestsSection({
  bookings = [],
  onSimulatePayment,
  onBrowseServices,
}) {
  const { t } = useLanguage();
  // Default filter is 'requested'
  const [statusFilter, setStatusFilter] = useState('requested');

  const getCountByStatus = (statusKey) =>
    bookings.filter((b) => (b.status || '').toLowerCase() === statusKey).length;

  const displayedBookings = bookings.filter(
    (b) => (b.status || '').toLowerCase() === statusFilter
  );

  const activeTabInfo =
    STATUS_TABS.find((tab) => tab.key === statusFilter) || STATUS_TABS[0];
  const activeTabLabel = t(activeTabInfo.labelKey);

  return (
    <div className="dashboard-section">
      <div className="requests-header-row">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <div>
            <span className="sub-title">{t('reqSubTitle')}</span>
            <h2>
              {activeTabLabel} {t('reqBookingsSuffix')} ({displayedBookings.length})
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
                {t(tab.labelKey)}
                <span className="request-filter-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {displayedBookings.length === 0 ? (
        <div className="requests-empty-card">
          <p>
            {t('reqEmptyPrefix')} <strong>{activeTabLabel.toLowerCase()}</strong>{' '}
            {t('reqEmptySuffix')}
          </p>
          <button
            type="button"
            className="find-tech-btn"
            onClick={onBrowseServices}
          >
            {t('reqBrowseBtn')}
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
                className={`active-booking-card status-${normalizedStatus} ${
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
                  <h3>
                    {t('reqTechnicianLabel')} {b.technician_name}
                  </h3>
                  <p>
                    <strong>{t('reqIssueLabel')}</strong> {b.issue_description} —{' '}
                    <strong>{t('reqAddressLabel')}</strong> {b.customer_address}
                  </p>
                  <p style={{ marginTop: '0.35rem', fontSize: '0.85rem' }}>
                    {t('reqEstimatedFee')}{' '}
                    <strong>
                      Rs. {Number(b.estimated_amount).toLocaleString()}
                    </strong>{' '}
                    | {t('reqPaymentLabel')}{' '}
                    <strong
                      style={{
                        color:
                          b.payment_status === 'paid_simulated'
                            ? '#15803d'
                            : '#b45309',
                      }}
                    >
                      {b.payment_status === 'paid_simulated'
                        ? t('reqPaidSimulated')
                        : t('reqUnpaid')}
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
                        {t('reqPayBtn')} {Number(b.estimated_amount).toLocaleString()}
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