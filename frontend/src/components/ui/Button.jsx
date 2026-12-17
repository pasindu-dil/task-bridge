import { Link } from 'react-router'
import Icon from '@/components/ui/Icon'

const variants = {
  primary: 'bg-brand-500 text-white shadow-brand hover:bg-brand-600',
  secondary: 'border border-line-strong bg-surface text-ink hover:border-brand-400 hover:text-brand-600',
  ghost: 'text-muted hover:bg-surface-sunken hover:text-ink',
  danger: 'bg-danger-500 text-white hover:bg-danger-600',
  'danger-outline': 'border border-danger-500/30 bg-surface text-danger-600 hover:bg-danger-50',
  dark: 'bg-ink text-white hover:bg-navy',
}

const sizes = {
  sm: 'h-8 gap-1.5 rounded-md px-3 text-xs',
  md: 'h-10 gap-2 rounded-lg px-4 text-sm',
  lg: 'h-12 gap-2 rounded-lg px-5 text-sm',
}

/**
 * <Button variant="primary|secondary|ghost|danger|danger-outline|dark" size="sm|md|lg" icon="plus" to="/path">
 * Renders a router <Link> when `to` is given, otherwise a <button type="button">.
 */
export default function Button({ variant = 'primary', size = 'md', icon, iconRight, to, className = '', children, ...props }) {
  const classes = `inline-flex shrink-0 cursor-pointer items-center justify-center font-bold whitespace-nowrap transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`
  const iconSize = size === 'sm' ? 14 : 17
  const content = (
    <>
      {icon && <Icon name={icon} size={iconSize} />}
      {children}
      {iconRight && <Icon name={iconRight} size={iconSize} />}
    </>
  )

  if (to) return <Link to={to} className={classes} {...props}>{content}</Link>
  return <button type="button" className={classes} {...props}>{content}</button>
}
