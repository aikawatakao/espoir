'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './layout.module.css';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

const navItems = [
    { href: '/dashboard', label: 'ダッシュボード', icon: 'LayoutDashboard' },
    { href: '/reviews', label: '口コミ一覧', icon: 'MessageSquare' },
    { href: '/surveys/create', label: 'アンケート作成', icon: 'FilePlus' },
    { href: '/settings', label: '設定', icon: 'Settings' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    <h2>ReviewHub</h2>
                </div>
                <nav className={styles.nav}>
                    {navItems.map((item) => (
                        <Link key={item.href} href={item.href} className={styles.navLink}>
                            <Button
                                variant={pathname === item.href ? 'secondary' : 'ghost'}
                                className={cn(styles.navButton, pathname === item.href && styles.active)}
                            >
                                {item.label}
                            </Button>
                        </Link>
                    ))}
                </nav>
                <div className={styles.userProfile}>
                    <div className={styles.avatar}>S</div>
                    <div className={styles.userInfo}>
                        <p className={styles.userName}>店舗管理者</p>
                        <p className={styles.storeName}>ラーメン山下</p>
                    </div>
                </div>
            </aside>
            <main className={styles.main}>
                {children}
            </main>
        </div>
    );
}
