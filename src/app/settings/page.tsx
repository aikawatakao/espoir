'use client';

import React, { useState } from 'react';
import styles from './page.module.css';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';

export default function SettingsPage() {
    const { showToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [storeName, setStoreName] = useState('');
    const [timezone, setTimezone] = useState('Asia/Tokyo');
    const [coupons, setCoupons] = useState<any[]>([]);

    // Coupon form state
    const [newCouponName, setNewCouponName] = useState('');
    const [newCouponProb, setNewCouponProb] = useState('0.1');
    const [newCouponDate, setNewCouponDate] = useState('2025-12-31');
    const [isAddingCoupon, setIsAddingCoupon] = useState(false);

    React.useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await fetch('/api/settings');
                if (res.ok) {
                    const data = await res.json();
                    setStoreName(data.name);
                    if (data.timezone) setTimezone(data.timezone);
                }
            } catch (error) {
                console.error('Failed to fetch settings:', error);
            }
        };

        const fetchCoupons = async () => {
            try {
                const res = await fetch('/api/settings/coupons');
                if (res.ok) {
                    const data = await res.json();
                    setCoupons(data);
                }
            } catch (error) {
                console.error('Failed to fetch coupons:', error);
            }
        };

        fetchSettings();
        fetchCoupons();
    }, []);

    const handleSave = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/settings', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: storeName, timezone }),
            });

            if (!res.ok) throw new Error('Failed to save');

            showToast('設定を保存しました', 'success');
        } catch (error) {
            showToast('保存に失敗しました', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddCoupon = async () => {
        if (!newCouponName || !newCouponDate) return;
        setIsAddingCoupon(true);
        try {
            const res = await fetch('/api/settings/coupons', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: newCouponName,
                    probability: newCouponProb,
                    expiresAt: newCouponDate
                }),
            });

            if (res.ok) {
                const newCoupon = await res.json();
                setCoupons([...coupons, newCoupon]);
                setNewCouponName('');
                showToast('クーポンを追加しました', 'success');
            } else {
                throw new Error('Failed to add coupon');
            }
        } catch (error) {
            showToast('クーポンの追加に失敗しました', 'error');
        } finally {
            setIsAddingCoupon(false);
        }
    };

    const handleDeleteCoupon = async (id: string) => {
        if (!confirm('このクーポンを削除しますか？')) return;
        try {
            const res = await fetch(`/api/settings/coupons/${id}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                setCoupons(coupons.filter(c => c.id !== id));
                showToast('クーポンを削除しました', 'success');
            } else {
                throw new Error('Failed to delete');
            }
        } catch (error) {
            showToast('削除に失敗しました', 'error');
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>設定</h1>
                    <p className={styles.subtitle}>店舗情報や連携設定を管理します</p>
                </div>
                <Button onClick={handleSave} isLoading={isLoading}>保存</Button>
            </header>

            <div className={styles.grid}>
                <Card>
                    <CardHeader>
                        <CardTitle>店舗情報</CardTitle>
                    </CardHeader>
                    <CardContent className={styles.formContent}>
                        <Input
                            label="店舗名"
                            value={storeName}
                            onChange={(e) => setStoreName(e.target.value)}
                        />
                        <Select
                            label="タイムゾーン"
                            value={timezone}
                            onChange={(e) => setTimezone(e.target.value)}
                            options={[
                                { label: 'Asia/Tokyo', value: 'Asia/Tokyo' },
                                { label: 'UTC', value: 'UTC' },
                                { label: 'America/New_York', value: 'America/New_York' },
                                { label: 'Europe/London', value: 'Europe/London' },
                            ]}
                        />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>外部連携</CardTitle>
                    </CardHeader>
                    <CardContent className={styles.formContent}>
                        <div className={styles.integrationItem}>
                            <div className={styles.integrationInfo}>
                                <div className={styles.integrationIcon}>G</div>
                                <div>
                                    <p className={styles.integrationName}>Google ビジネスプロフィール</p>
                                    <p className={styles.integrationStatus}>口コミの取得・返信に必要です</p>
                                </div>
                            </div>
                            <Badge variant="success">連携済み</Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>クーポン設定</CardTitle>
                    </CardHeader>
                    <CardContent className={styles.formContent}>
                        <div className={styles.couponList}>
                            {coupons.map(coupon => (
                                <div key={coupon.id} className={styles.couponItem} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #eee', borderRadius: '8px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ fontWeight: 'bold' }}>{coupon.name}</div>
                                            <div style={{ fontSize: '0.875rem', color: '#666' }}>
                                                当選確率: {coupon.probability} | 期限: {new Date(coupon.expiresAt).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <Button variant="outline" size="sm" onClick={() => handleDeleteCoupon(coupon.id)} style={{ color: 'red', borderColor: 'red' }}>
                                            削除
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={styles.addCouponForm} style={{ marginTop: '1rem', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                            <h4 style={{ marginBottom: '1rem', fontSize: '0.875rem', fontWeight: 'bold' }}>新規クーポン追加</h4>
                            <Input
                                label="クーポン名"
                                value={newCouponName}
                                onChange={(e) => setNewCouponName(e.target.value)}
                                placeholder="例: 次回トッピング無料"
                            />
                            <div className={styles.row}>
                                <Input
                                    label="当選確率 (0.0 - 1.0)"
                                    value={newCouponProb}
                                    onChange={(e) => setNewCouponProb(e.target.value)}
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    max="1"
                                />
                                <Input
                                    label="有効期限"
                                    type="date"
                                    value={newCouponDate}
                                    onChange={(e) => setNewCouponDate(e.target.value)}
                                />
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                className={styles.addButton}
                                onClick={handleAddCoupon}
                                isLoading={isAddingCoupon}
                                style={{ marginTop: '1rem' }}
                            >
                                + クーポンを追加
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
