'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { googleAnalytics, cookieConsent } from '../utils/cookies';
import styles from '../styles/PrivacyComponents.module.css';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-JXGEKF957C';

function setBrowserGaDisable(optedOut: boolean) {
  if (typeof window === 'undefined' || !GA_ID) return;
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = optedOut;
}

export default function GoogleAnalyticsOptOut() {
  const [gaStatus, setGAStatus] = useState({
    optedOut: false,
    hasGACookies: false,
    consentGiven: false
  });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const updateStatus = useCallback(() => {
    const status = googleAnalytics.getStatus();
    const envDisabled =
      typeof window !== 'undefined' &&
      Boolean((window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`]);
    setGAStatus({ ...status, optedOut: status.optedOut || envDisabled });
  }, []);

  useEffect(() => {
    updateStatus();

    const handleConsentChange = () => {
      updateStatus();
    };

    window.addEventListener('cookieConsentChanged', handleConsentChange);

    return () => {
      window.removeEventListener('cookieConsentChanged', handleConsentChange);
    };
  }, [updateStatus]);

  const handleOptOut = async () => {
    setLoading(true);
    setStatusMessage('');

    try {
      googleAnalytics.setOptOut(true);
      setBrowserGaDisable(true);

      const consent = cookieConsent.getConsent();
      if (consent && consent.performance) {
        const updatedConsent = {
          ...consent,
          performance: false,
          timestamp: Date.now()
        };
        cookieConsent.setConsent(updatedConsent);

        window.dispatchEvent(new CustomEvent('cookieConsentChanged', {
          detail: updatedConsent
        }));
      }

      updateStatus();
      setStatusMessage('You have successfully opted out of Google Analytics tracking.');
    } catch (error) {
      console.error('Error opting out of GA:', error);
      setStatusMessage('There was an error processing your opt-out request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOptIn = async () => {
    setLoading(true);
    setStatusMessage('');

    try {
      googleAnalytics.setOptOut(false);
      setBrowserGaDisable(false);

      const consent = cookieConsent.getConsent() || {
        necessary: true,
        performance: true,
        functional: false,
        timestamp: Date.now()
      };

      if (!consent.performance) {
        const updatedConsent = {
          ...consent,
          performance: true,
          timestamp: Date.now()
        };
        cookieConsent.setConsent(updatedConsent);

        window.dispatchEvent(new CustomEvent('cookieConsentChanged', {
          detail: updatedConsent
        }));
      }

      updateStatus();
      setStatusMessage('You have successfully opted in to Google Analytics tracking.');
    } catch (error) {
      console.error('Error opting in to GA:', error);
      setStatusMessage('There was an error processing your opt-in request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.inventoryContainer}>
      <div className={styles.categoryCard}>
        <div className={styles.categoryHeader}>
          <h3>Google Analytics Status</h3>
          <span className={styles.categoryBadge}>
            {gaStatus.optedOut ? 'Opted Out' : 'Active'}
          </span>
        </div>

        <div className={styles.categoryDescription}>
          <p>
            Google Analytics helps us understand how visitors use our website.
            This data is anonymous and used solely to improve our services.
          </p>
        </div>

        <div className={styles.dataTable} tabIndex={0} role="region" aria-label="Google Analytics status">
          <table>
            <tbody>
              <tr>
                <td className={styles.dataKey}>Tracking Status:</td>
                <td className={styles.dataValue}>
                  {gaStatus.optedOut ? (
                    <span style={{ color: '#15803d', fontWeight: 600 }}>✓ Opted Out</span>
                  ) : (
                    <span style={{ color: '#b45309', fontWeight: 600 }}>Active</span>
                  )}
                </td>
              </tr>
              <tr>
                <td className={styles.dataKey}>Performance Cookies:</td>
                <td className={styles.dataValue}>
                  {gaStatus.consentGiven ? 'Allowed' : 'Blocked'}
                </td>
              </tr>
              <tr>
                <td className={styles.dataKey}>GA Cookies Present:</td>
                <td className={styles.dataValue}>
                  {gaStatus.hasGACookies ? 'Yes' : 'No'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {statusMessage && (
          <p role="status" style={{ marginTop: '12px', fontSize: '0.9rem', fontWeight: 500, color: '#0c447c' }}>
            {statusMessage}
          </p>
        )}

        <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {gaStatus.optedOut ? (
            <button
              type="button"
              onClick={handleOptIn}
              disabled={loading}
              className={styles.exportButton}
              style={{ background: 'linear-gradient(135deg, #15803d 0%, #166534 100%)' }}
            >
              {loading ? (
                <>
                  <span className={styles.spinner}></span> Processing...
                </>
              ) : (
                '✓ Opt In to Google Analytics'
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleOptOut}
              disabled={loading}
              className={styles.deleteButton}
            >
              {loading ? (
                <>
                  <span className={styles.spinner}></span> Processing...
                </>
              ) : (
                '✕ Opt Out of Google Analytics'
              )}
            </button>
          )}

          {gaStatus.hasGACookies && (
            <button
              type="button"
              onClick={() => {
                googleAnalytics.clearCookies();
                updateStatus();
                setStatusMessage('Google Analytics cookies have been cleared.');
              }}
              className={styles.cancelButton}
            >
              Clear GA Cookies
            </button>
          )}
        </div>

        <div className={styles.privacyNotice} style={{ marginTop: '20px' }}>
          <p>
            <strong>Note:</strong> Opting out will prevent Google Analytics from collecting
            data about your visits. This setting will persist across browser sessions.
            You can change this preference at any time.
          </p>
        </div>
      </div>
    </div>
  );
}
