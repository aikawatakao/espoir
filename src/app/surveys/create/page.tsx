'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { useToast } from '@/components/ui/Toast';

export default function SurveyCreatePage() {
    const router = useRouter();
    const { showToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [aiPreview, setAiPreview] = useState('');

    // Form state
    const [title, setTitle] = useState('');
    const [q1Type, setQ1Type] = useState('good_points');
    const [q2Type, setQ2Type] = useState('impressions');
    const [q3Text, setQ3Text] = useState('');

    const handleSave = async () => {
        if (!title) {
            showToast('アンケート名を入力してください', 'error');
            return;
        }

        setIsLoading(true);
        try {
            const questions = [
                { id: 'q1', type: 'single_select', category: q1Type, text: '質問1' },
                { id: 'q2', type: 'multi_select', category: q2Type, text: '質問2' },
                { id: 'q3', type: 'text', text: q3Text || 'ご自由にご感想を' },
            ];

            const res = await fetch('/api/surveys', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, questions }),
            });

            if (!res.ok) throw new Error('Failed to create survey');

            const data = await res.json();
            showToast('アンケートを作成しました', 'success');
            router.push(`/surveys/${data.id}`); // Redirect to detail page (to be implemented)
        } catch (error) {
            showToast('作成に失敗しました', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const generatePreview = async () => {
        setAiPreview('生成中...');
        await new Promise(resolve => setTimeout(resolve, 1500));
        setAiPreview('【AI生成プレビュー】\nご来店ありがとうございます。料理の味と接客についてお褒めいただき、大変嬉しく思います。またのご来店を心よりお待ちしております。');
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>アンケート作成</h1>
                    <p className={styles.subtitle}>顧客向けのアンケートを設定します</p>
                </div>
                <div className={styles.actions}>
                    <Button onClick={handleSave} isLoading={isLoading}>作成して保存</Button>
                </div>
            </header>

            <div className={styles.grid}>
                <Card className={styles.formCard}>
                    <CardHeader>
                        <CardTitle>アンケート設定</CardTitle>
                    </CardHeader>
                    <CardContent className={styles.formContent}>
                        <Input
                            label="アンケート名"
                            placeholder="例：来店後の簡単アンケート"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        <div className={styles.questionGroup}>
                            <h3 className={styles.groupTitle}>質問設定</h3>
                            <Select
                                label="質問1 (単一選択)"
                                value={q1Type}
                                onChange={(e) => setQ1Type(e.target.value)}
                                options={[
                                    { label: '良かった点', value: 'good_points' },
                                    { label: '満足度', value: 'satisfaction' },
                                ]}
                            />
                            <Select
                                label="質問2 (複数選択)"
                                value={q2Type}
                                onChange={(e) => setQ2Type(e.target.value)}
                                options={[
                                    { label: '印象に残った点', value: 'impressions' },
                                    { label: '知ったきっかけ', value: 'source' },
                                ]}
                            />
                            <Input
                                label="質問3 (自由記述)"
                                placeholder="例：ご自由にご感想を"
                                value={q3Text}
                                onChange={(e) => setQ3Text(e.target.value)}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className={styles.previewCard}>
                    <CardHeader>
                        <CardTitle>AI生成プレビュー</CardTitle>
                    </CardHeader>
                    <CardContent className={styles.previewContent}>
                        <p className={styles.previewDesc}>
                            回答に基づいて生成される口コミのイメージを確認できます。
                        </p>
                        <Button variant="secondary" size="sm" onClick={generatePreview}>
                            AI生成を試す
                        </Button>
                        <Textarea
                            readOnly
                            value={aiPreview}
                            placeholder="ここに生成された文章が表示されます"
                            className={styles.previewArea}
                        />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
