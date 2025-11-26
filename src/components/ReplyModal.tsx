'use client';

import React, { useState, useEffect } from 'react';
import styles from './ReplyModal.module.css';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { useToast } from '@/components/ui/Toast';

interface ReplyModalProps {
    isOpen: boolean;
    onClose: () => void;
    review: {
        id: string;
        author: string;
        content: string;
        rating: number;
    };
    onReplied?: () => void;
}

export const ReplyModal: React.FC<ReplyModalProps> = ({ isOpen, onClose, review, onReplied }) => {
    const { showToast } = useToast();
    const [draft, setDraft] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [isPosting, setIsPosting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setDraft('');
            handleGenerate();
        }
    }, [isOpen]);

    const handleGenerate = async () => {
        setIsGenerating(true);
        try {
            const res = await fetch('/api/ai/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    reviewContent: review.content,
                    rating: review.rating,
                    authorName: review.author,
                }),
            });

            if (!res.ok) throw new Error('Failed to generate reply');

            const data = await res.json();
            setDraft(data.reply);
        } catch (error) {
            showToast('生成に失敗しました', 'error');
        } finally {
            setIsGenerating(false);
        }
    };

    const handlePost = async () => {
        setIsPosting(true);
        try {
            const res = await fetch('/api/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    reviewId: review.id,
                    content: draft,
                }),
            });

            if (!res.ok) throw new Error('Failed to post reply');

            showToast('返信を投稿しました', 'success');
            if (onReplied) onReplied();
            onClose();
        } catch (error) {
            showToast('投稿に失敗しました', 'error');
        } finally {
            setIsPosting(false);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="返信を作成"
            footer={
                <>
                    <Button variant="ghost" onClick={onClose}>キャンセル</Button>
                    <Button onClick={handlePost} isLoading={isPosting}>承認して投稿</Button>
                </>
            }
        >
            <div className={styles.container}>
                <div className={styles.originalReview}>
                    <p className={styles.label}>元の口コミ</p>
                    <p className={styles.content}>{review.content}</p>
                </div>

                <div className={styles.draftSection}>
                    <div className={styles.draftHeader}>
                        <p className={styles.label}>AI返信案</p>
                        <Button size="sm" variant="secondary" onClick={handleGenerate} isLoading={isGenerating}>
                            再生成
                        </Button>
                    </div>
                    <Textarea
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        className={styles.textarea}
                        placeholder="返信案がここに生成されます"
                    />
                </div>
            </div>
        </Modal>
    );
};
