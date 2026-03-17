import React from 'react';
import { cn } from '@/lib/utils';
import { CheckIcon, LucideIcon, MinusIcon } from 'lucide-react';

function PricingTable({ className, ...props }: React.ComponentProps<'table'>) {
    return (
        <div
            data-slot="table-container"
            className="relative w-full overflow-x-auto"
        >
            <table className={cn('w-full text-sm', className)} {...props} />
        </div>
    );
}

function PricingTableHeader({ ...props }: React.ComponentProps<'thead'>) {
    return <thead data-slot="table-header" {...props} />;
}

function PricingTableBody({
    className,
    ...props
}: React.ComponentProps<'tbody'>) {
    return (
        <tbody
            data-slot="table-body"
            className={cn('[&_tr]:divide-x [&_tr]:divide-white/5 [&_tr]:border-b [&_tr]:border-white/5', className)}
            {...props}
        />
    );
}

function PricingTableRow({ ...props }: React.ComponentProps<'tr'>) {
    return <tr data-slot="table-row" {...props} />;
}

function PricingTableCell({
    className,
    children,
    highlight,
    ...props
}: React.ComponentProps<'td'> & { children: boolean | string; highlight?: boolean }) {
    return (
        <td
            data-slot="table-cell"
            className={cn(
                'p-4 align-middle whitespace-nowrap text-gray-400',
                highlight && children === true && 'bg-solquant-gold/10',
                className
            )}
            {...props}
        >
            {children === true ? (
                <CheckIcon aria-hidden="true" className={cn('size-4', highlight ? 'text-solquant-gold' : 'text-solquant-gold')} />
            ) : children === false ? (
                <MinusIcon aria-hidden="true" className="size-4 text-white/20" />
            ) : (
                children
            )}
        </td>
    );
}

function PricingTableHead({ className, ...props }: React.ComponentProps<'th'>) {
    return (
        <th
            data-slot="table-head"
            className={cn(
                'p-2 text-left align-middle font-medium whitespace-nowrap text-gray-500 text-xs uppercase tracking-widest',
                className,
            )}
            {...props}
        />
    );
}

function PricingTablePlan({
    name,
    price,
    compareAt,
    icon: Icon,
    children,
    className,
    ...props
}: React.ComponentProps<'div'> & PricingPlanType) {
    return (
        <div
            className={cn(
                'bg-[#0a0a0a] relative h-full overflow-hidden rounded-2xl border border-white/10 p-4 font-normal backdrop-blur-sm',
                className,
            )}
            {...props}
        >
            <div className="flex items-center gap-2">
                <div className="flex items-center justify-center rounded-full border border-white/10 p-1.5 bg-white/5">
                    {Icon && <Icon className="h-3 w-3 text-solquant-gold" />}
                </div>
                <h3 className="text-gray-300 font-mono text-sm uppercase tracking-wider">{name}</h3>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground font-mono">{price}</span>
                {compareAt && (
                    <span className="text-gray-500 text-sm line-through font-mono">
                        {compareAt}
                    </span>
                )}
            </div>
            <div className="relative z-10 mt-4">{children}</div>
        </div>
    );
}

type PricingPlanType = {
    name: string;
    icon: LucideIcon;
    price: string;
    compareAt?: string;
};

type FeatureValue = boolean | string;

type FeatureItem = {
    label: string;
    values: FeatureValue[];
    highlightChecked?: boolean;
};

export {
    type PricingPlanType,
    type FeatureValue,
    type FeatureItem,
    PricingTable,
    PricingTableHeader,
    PricingTableBody,
    PricingTableRow,
    PricingTableHead,
    PricingTableCell,
    PricingTablePlan,
};
