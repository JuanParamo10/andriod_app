import { requireNativeComponent, ViewProps } from 'react-native';

interface AvatarViewProps extends ViewProps {
  name: string;
}

export const AvatarView = requireNativeComponent<AvatarViewProps>('AvatarView');
