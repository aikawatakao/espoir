import React from 'react';
import styles from './Spinner.module.css';
import { cn } from '@/lib/utils';

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
    size?: 'sm' | 'md' | 'lg';
}

export const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
    ({ className, size = 'md', ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(styles.spinner, styles[size], className)}
                {...props}
            />
        );
    }
);
Spinner.displayName = 'Spinner';
