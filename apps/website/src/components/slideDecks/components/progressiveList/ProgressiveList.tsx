import { List } from '@chakra-ui/react';
import type { ListRootProps } from '@chakra-ui/react';

export interface ProgressiveItem {
  text: string;
  shown?: boolean;
}

interface ProgressiveList extends ListRootProps {
  items: ProgressiveItem[];
  type?: 'numbered' | 'bullet';
}

export function ProgressiveList(props: ProgressiveList) {
  const { items, type = 'bullet', ...style } = props;

  const as = type === 'numbered' ? 'ol' : 'ul';

  return (
    <List.Root variant="slide" as={as} {...style}>
      {items.map((item, index) => {
        const { text, shown = true } = item;
        return (
          <List.Item key={index} opacity={shown ? 1 : 0}>
            {text}
          </List.Item>
        );
      })}
    </List.Root>
  );
}
