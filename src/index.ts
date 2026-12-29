// ═══════════════════════════════════════════════════════════════
// Bastet UI — Main Entry Point
// ═══════════════════════════════════════════════════════════════

// Base styles (resets, typography)
import './styles/globals.css';

// Theme system
export { BstThemeProvider, useBstTheme } from './theme';
export type { BstThemeProviderProps } from './theme';
export { 
  themeNames, 
  themes,
  lightTheme,
  darkTheme,
  orientalTheme,
  blackMetalTheme,
  pinkTheme,
  whiteCityTheme,
  resolveTokens,
} from './theme/tokens';
export { contrastRatio, readableOn } from './utils/colors';
export type { ThemeName, BstThemeTokens, BstSeedTokens } from './theme/tokens';

// Components
export { Button } from './components/Button';
export type { ButtonProps, ButtonSize, ButtonVariant } from './components/Button';

export { Badge } from './components/Badge';
export type { BadgeProps, BadgeColor, BadgeSize, BadgeVariant } from './components/Badge';

export { Card, CardHeader, CardBody, CardFooter } from './components/Card';
export type { CardProps } from './components/Card';

export { ThemeSwitcher } from './components/ThemeSwitcher';
export type { ThemeSwitcherProps, ThemeSwitcherSize } from './components/ThemeSwitcher';

// Typography
export * from './components/Typography';

export { Dropdown } from './components/Dropdown';

export { LanguageSwitcher } from './components/LanguageSwitcher';
export type { LanguageOption, LanguageSwitcherProps, LanguageSwitcherSize } from './components/LanguageSwitcher';

export { Navbar } from './components/Navbar';
export type { NavbarLink, NavbarProps } from './components/Navbar';

export { List, ListItem } from './components/List';
export type { ListProps, ListItemProps, ListVariant } from './components/List';

export { Footer } from './components/Footer';
export type { FooterProps, SocialLink, SocialPlatform } from './components/Footer';

export { ExperienceTimeline } from './components/ExperienceTimeline';
export type { ExperienceItem, ExperienceLayout, ExperienceTimelineProps } from './components/ExperienceTimeline';

export { Modal } from './components/Modal';
export type { ModalProps } from './components/Modal';

export { HeroCreativeLayout } from './components/HeroCreativeLayout';
export type { HeroCreativeLayoutProps } from './components/HeroCreativeLayout';

export { Carousel } from './components/Carousel';
export type { CarouselProps } from './components/Carousel';

export { Input } from './components/FormField';
export type { InputProps } from './components/FormField';

export { Textarea } from './components/FormField';
export type { TextareaProps } from './components/FormField';

export { Select } from './components/FormField';
export type { SelectOption, SelectProps } from './components/FormField';

export { ToastProvider, useToast } from './components/Toast';
export type { ToastItem, ToastOptions, ToastPosition, ToastProviderProps, ToastType } from './components/Toast';

export { CopyPill } from './components/CopyPill';
export type { CopyPillProps } from './components/CopyPill';

export { Tooltip } from './components/Tooltip';
export type { TooltipProps } from './components/Tooltip';

// Layout, data and controls
export { Section } from './components/Section';
export type { SectionProps } from './components/Section';
export { Split } from './components/Split';
export type { SplitProps } from './components/Split';
export { Stack } from './components/Stack';
export type { StackProps } from './components/Stack';
export { StatList } from './components/StatList';
export type { StatListProps, Stat } from './components/StatList';
export { CodeBlock } from './components/CodeBlock';
export type { CodeBlockProps } from './components/CodeBlock';
export { ColorInput } from './components/ColorInput';
export type { ColorInputProps } from './components/ColorInput';
export { Slider } from './components/Slider';
export type { SliderProps } from './components/Slider';
export { Switch } from './components/Switch';
export type { SwitchProps } from './components/Switch';
export { ExpandingPanels } from './components/ExpandingPanels';
export type { ExpandingPanelsProps, ExpandingPanel } from './components/ExpandingPanels';
export { Tabs } from './components/Tabs';
export type { TabsProps, TabItem } from './components/Tabs';
export { Table } from './components/Table';
export type { TableProps, TableColumn } from './components/Table';
