import React from 'react';
import LucideIcon from 'react-native-vector-icons/Lucide';

type IconName = string;

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

const Icon = ({ name, size = 24, color = '#000' }: IconProps) => {
  return <LucideIcon name={name} size={size} color={color} />;
};

export default Icon;
