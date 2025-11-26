'use client';

import React, { useState } from 'react';
import styles from './page.module.css';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { useToast } from '@/components/ui/Toast';

export default function SurveyResponsePage() {
    const { showToast } = useToast();
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [generatedReview, setGeneratedReview] = useState('');

    const handleNext = () => {
        setStep(step + 1);
    };

    const handleBack = () => {
        setStep(step - 1);
    };

    const handleGenerate = async () => {
        setIsLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            setGeneratedReview('お店の雰囲気がとても良く、スタッフの方の対応も丁寧でした。特にラーメンのスープが絶品で、また食べに行きたいと思います。');
            setStep(3);
        } catch (error) {
            showToast('生成に失敗しました', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handlePost = () => {
        window.open('https://search.google.com/local/writereview?placeid=PLACE_ID', '_blank');
        showToast('Google投稿画面を開きました', 'success');
    };

    return (
        <div className={styles.container}>
            <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${(step / 3) * 100}%` }} />
            </div>

            <Card className={styles.card}>
                <CardHeader>
                    <CardTitle>アンケートにご協力ください ({step}/3)</CardTitle>
                </CardHeader>
                <CardContent className={styles.content}>
                    {step === 1 && (
                        <div className={styles.stepContent}>
                            <Select
                                label="Q1. 本日の満足度はいかがでしたか？"
                                options={[
                                    { label: 'とても満足', value: '5' },
                                    { label: '満足', value: '4' },
                                    { label: '普通', value: '3' },
                                    { label: 'やや不満', value: '2' },
                                    { label: '不満', value: '1' },
                                ]}
                                placeholder="選択してください"
                            />
                            <Select
                                label="Q2. 特に良かった点は？"
                                options={[
                                    { label: '味', value: 'taste' },
                                    { label: '接客', value: 'service' },
                                    { label: '雰囲気', value: 'atmosphere' },
                                    { label: '価格', value: 'price' },
                                ]}
                                placeholder="選択してください"
                            />
                            <Button onClick={handleNext} className={styles.nextButton}>次へ</Button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className={styles.stepContent}>
                            <Textarea
                                label="Q3. ご感想を自由にお書きください"
                                placeholder="例：スープが熱々で美味しかったです。"
                                className={styles.textarea}
                            />
                            <div className={styles.buttonGroup}>
                                <Button variant="ghost" onClick={handleBack}>戻る</Button>
                                <Button onClick={handleGenerate} isLoading={isLoading}>
                                    おすすめの文章を作成
                                </Button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className={styles.stepContent}>
                            <p className={styles.instruction}>
                                以下の文章が生成されました。コピーしてGoogleマップに投稿しましょう！
                            </p>
                            <Textarea
                                value={generatedReview}
                                onChange={(e) => setGeneratedReview(e.target.value)}
                                className={styles.generatedArea}
                            />
                            <div className={styles.buttonGroup}>
                                <Button variant="ghost" onClick={() => setStep(2)}>戻る</Button>
                                <Button variant="primary" onClick={handlePost} className={styles.postButton}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '0.5rem' }}>
                                        <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-2.15-.15-2.15z" />
                                    </svg>
                                    Googleで投稿する
                                </Button>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
