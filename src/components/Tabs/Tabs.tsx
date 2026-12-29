import * as RadixTabs from '@radix-ui/react-tabs';
import React from 'react';
import styles from './Tabs.module.css';

export interface TabItem {
  /** Unique id of the tab */
  value: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'dir'> {
  items: TabItem[];
  /** Controlled open tab */
  value?: string;
  /** Initially open tab when uncontrolled. Defaults to the first one */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Accessible name of the tab list */
  label?: string;
  /** Keeps hidden panels in the page, so forms inside them keep what was typed */
  keepMounted?: boolean;
}

/** Tabbed panels with arrow-key navigation. */
export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ items, value, defaultValue, onValueChange, label, keepMounted = false, className, ...rest }, ref) => (
    <RadixTabs.Root
      ref={ref}
      className={[styles.tabs, className].filter(Boolean).join(' ')}
      value={value}
      defaultValue={defaultValue ?? items[0]?.value}
      onValueChange={onValueChange}
      {...rest}
    >
      <RadixTabs.List className={styles.list} aria-label={label}>
        {items.map((item) => (
          <RadixTabs.Trigger key={item.value} value={item.value} disabled={item.disabled} className={styles.trigger}>
            {item.label}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      {items.map((item) => (
        <RadixTabs.Content
          key={item.value}
          value={item.value}
          className={styles.panel}
          forceMount={keepMounted || undefined}
        >
          {item.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  ),
);
Tabs.displayName = 'Tabs';
