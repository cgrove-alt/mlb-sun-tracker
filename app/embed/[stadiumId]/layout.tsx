import type { Metadata } from 'next';
import React from 'react';
import styles from './embed.module.css';

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return <div className={styles.embedViewport}>{children}</div>;
}
