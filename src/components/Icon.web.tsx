import React from 'react';
import * as LucideIcons from 'lucide-react';

type IconName = string;

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>> = {};

const getIconComponent = (name: string) => {
  const camelCaseName = name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
    
  if (!iconMap[name]) {
    iconMap[name] = LucideIcons[camelCaseName as keyof typeof LucideIcons];
  }
  return iconMap[name];
};

const Icon = ({ name, size = 24, color = '#000' }: IconProps) => {
  const IconComponent = getIconComponent(name);
  
  if (!IconComponent) {
    console.warn(`Icon ${name} not found`);
    return null;
  }

  return <IconComponent size={size} color={color} strokeWidth={2} />;
};

export default Icon;
