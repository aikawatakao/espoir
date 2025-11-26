import React from 'react';
import styles from './Input.module.css';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, label, error, id, ...props }, ref) => {
        const inputId = id || React.useId();

        return (
            <div className={styles.container}>
                {label && <label htmlFor={inputId} className={styles.label}>{label}</label>}
                <input
                    type={type}
                    className={cn(
                        styles.input,
                        error && styles.hasError,
                        className
                    )}
                    ref={ref}
                    id={inputId}
                    {...props}
                />
                {error && <p className={styles.error}>{error}</p>}
            </div>
        );
    }
);
Input.displayName = 'Input';
