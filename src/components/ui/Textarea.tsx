import React from 'react';
import styles from './Textarea.module.css';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, label, error, id, ...props }, ref) => {
        const textareaId = id || React.useId();

        return (
            <div className={styles.container}>
                {label && <label htmlFor={textareaId} className={styles.label}>{label}</label>}
                <textarea
                    className={cn(
                        styles.textarea,
                        error && styles.hasError,
                        className
                    )}
                    ref={ref}
                    id={textareaId}
                    {...props}
                />
                {error && <p className={styles.error}>{error}</p>}
            </div>
        );
    }
);
Textarea.displayName = 'Textarea';
