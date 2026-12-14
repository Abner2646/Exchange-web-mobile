'use client';

// White-label sales-landing waitlist, shown to the real super_admin owner in the admin panel.
// Reads GET /api/launch/leads (super_admin gated server-side).
import { useTranslation } from '@/shared/i18n';
import { useLeads } from '../queries';
import styles from './admin.module.css';

export function LeadsView() {
  const { t, locale } = useTranslation();
  const { data: leads = [], isLoading } = useLeads();

  return (
    <div className={styles.panel}>
      <div className={styles.card}>
        <h2 className={styles.sectionTitle}>{t('admin.leads.heading')} ({leads.length})</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>{t('admin.leads.col.date')}</th>
                <th>{t('admin.leads.col.email')}</th>
                <th>{t('admin.leads.col.plan')}</th>
                <th>{t('admin.leads.col.source')}</th>
                <th>{t('admin.leads.col.locale')}</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && <tr><td colSpan={5}>{t('common.loading')}</td></tr>}
              {!isLoading && leads.length === 0 && <tr><td colSpan={5}>{t('admin.leads.empty')}</td></tr>}
              {leads.map((l) => (
                <tr key={l.id}>
                  <td>{new Date(l.createdAt).toLocaleString(locale)}</td>
                  <td className={styles.mono}>{l.email}{l.name ? ` · ${l.name}` : ''}{l.company ? ` (${l.company})` : ''}</td>
                  <td>{l.plan ?? '—'}</td>
                  <td>{l.source ?? '—'}</td>
                  <td>{l.locale ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
