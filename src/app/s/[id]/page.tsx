'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import styles from './page.module.css';

export default function SurveyPage() {
    const params = useParams();
    const id = params.id as string;

    const [survey, setSurvey] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [answers, setAnswers] = useState<Record<string, any>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        const fetchSurvey = async () => {
            try {
                const res = await fetch(`/api/surveys/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setSurvey(data);
                }
            } catch (error) {
                console.error('Failed to fetch survey:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchSurvey();
    }, [id]);

    const handleAnswerChange = (questionId: string, value: any) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: value
        }));
    };

    const handleMultiSelectChange = (questionId: string, value: string, checked: boolean) => {
        setAnswers(prev => {
            const current = (prev[questionId] as string[]) || [];
            if (checked) {
                return { ...prev, [questionId]: [...current, value] };
            } else {
                return { ...prev, [questionId]: current.filter(v => v !== value) };
            }
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/surveys/${id}/answer`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ answers }),
            });

            if (res.ok) {
                setIsSubmitted(true);
            } else {
                alert('送信に失敗しました。もう一度お試しください。');
            }
        } catch (error) {
            console.error('Failed to submit:', error);
            alert('エラーが発生しました。');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) return <div className={styles.container}>読み込み中...</div>;
    if (!survey) return <div className={styles.container}>アンケートが見つかりません</div>;

    if (isSubmitted) {
        return (
            <div className={styles.container}>
                <div className={styles.card}>
                    <div className={styles.successMessage}>
                        <div className={styles.successIcon}>✅</div>
                        <h2 className={styles.successTitle}>ありがとうございます</h2>
                        <p>アンケートへのご協力ありがとうございました。</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <header className={styles.header}>
                    <h1 className={styles.title}>{survey.title}</h1>
                    <p className={styles.description}>以下の質問にお答えください</p>
                </header>

                <form className={styles.form} onSubmit={handleSubmit}>
                    {survey.questions.map((q: any) => (
                        <div key={q.id} className={styles.question}>
                            <label className={styles.questionLabel}>{q.text}</label>

                            {q.type === 'single_select' && (
                                <div className={styles.radioGroup}>
                                    {['とても良い', '良い', '普通', '悪い'].map((opt) => (
                                        <label key={opt} className={styles.radioLabel}>
                                            <input
                                                type="radio"
                                                name={q.id}
                                                value={opt}
                                                className={styles.radioInput}
                                                onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                                                required
                                            />
                                            {opt}
                                        </label>
                                    ))}
                                </div>
                            )}

                            {q.type === 'multi_select' && (
                                <div className={styles.checkboxGroup}>
                                    {['味', '接客', '雰囲気', '価格', '立地'].map((opt) => (
                                        <label key={opt} className={styles.radioLabel}>
                                            <input
                                                type="checkbox"
                                                value={opt}
                                                className={styles.radioInput}
                                                onChange={(e) => handleMultiSelectChange(q.id, opt, e.target.checked)}
                                            />
                                            {opt}
                                        </label>
                                    ))}
                                </div>
                            )}

                            {q.type === 'text' && (
                                <textarea
                                    className={styles.textarea}
                                    onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                                    placeholder="自由にご記入ください"
                                />
                            )}
                        </div>
                    ))}

                    <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
                        {isSubmitting ? '送信中...' : '回答を送信する'}
                    </button>
                </form>
            </div>
        </div>
    );
}
