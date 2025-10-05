export type ClipboardItemType = 'text' | 'link' | 'image' | 'color';

export interface ClipboardItem {
  id: string;
  content: string;
  type: ClipboardItemType;
  sourceApp: string;
  sourceAppIcon: string;
  timestamp: Date;
  isPinned: boolean;
  tags?: string[];
  imageUrl?: string;
  colorValue?: string;
}

export interface Pinboard {
  id: string;
  name: string;
  items: ClipboardItem[];
  color: string;
}
