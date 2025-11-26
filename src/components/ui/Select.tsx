import React from 'react';
import styles from './Select.module.css';
import { cn } from '@/lib/utils';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options: { label: string; value: string }[];
    placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, id, options, placeholder, ...props }, ref) => {
        const selectId = id || React.useId();

        return (
            <div className={styles.container}>
                {label && <label htmlFor={selectId} className={styles.label}>{label}</label>}
                <div className={styles.wrapper}>
                    <select
                        className={cn(
                            styles.select,
                            error && styles.hasError,
                            className
                        )}
                        ref={ref}
                        id={selectId}
                        {...props}
                        defaultValue={placeholder ? "" : undefined}
                    >
                        {placeholder && <option value="" disabled>{placeholder}</option>}
                        {options.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <div className={styles.icon}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
                {error && <p className={styles.error}>{error}</p>}
            </div>
        );
    }
);
Select.displayName = 'Select';
