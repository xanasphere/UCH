import { ClipboardItem, Pinboard } from '../types/clipboard';

// Generate more mock data for testing scroll
const generateMockItems = (): ClipboardItem[] => {
  const baseItems: ClipboardItem[] = [
    {
      id: '1',
      content: 'https://www.figma.com/design/abc123',
      type: 'link',
      sourceApp: 'Figma',
      sourceAppIcon: '🎨',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      isPinned: true,
      tags: ['work', 'design'],
    },
    {
      id: '2',
      content: 'Universal Clipboard History - một ứng dụng quản lý clipboard đa thiết bị với đồng bộ iCloud',
      type: 'text',
      sourceApp: 'Notes',
      sourceAppIcon: '📝',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      isPinned: true,
    },
    {
      id: '3',
      content: '#0D9488',
      type: 'color',
      sourceApp: 'Sketch',
      sourceAppIcon: '💎',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      isPinned: false,
      colorValue: '#0D9488',
    },
    {
      id: '4',
      content: 'https://unsplash.com/photos/sample-image',
      type: 'image',
      sourceApp: 'Safari',
      sourceAppIcon: '🧭',
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      isPinned: false,
      imageUrl: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400',
    },
    {
      id: '5',
      content: 'const handleCopy = () => { navigator.clipboard.writeText(content); }',
      type: 'text',
      sourceApp: 'VS Code',
      sourceAppIcon: '💻',
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      isPinned: false,
      tags: ['code'],
    },
    {
      id: '6',
      content: 'https://github.com/username/universal-clipboard',
      type: 'link',
      sourceApp: 'Chrome',
      sourceAppIcon: '🌐',
      timestamp: new Date(Date.now() - 1000 * 60 * 90),
      isPinned: false,
    },
    {
      id: '7',
      content: 'Triết Lý Thiết Kế: Liền mạch (Seamless), Tập trung (Focused), và Bảo mật (Private)',
      type: 'text',
      sourceApp: 'Mail',
      sourceAppIcon: '📧',
      timestamp: new Date(Date.now() - 1000 * 60 * 120),
      isPinned: false,
    },
    {
      id: '8',
      content: '#10B981',
      type: 'color',
      sourceApp: 'Figma',
      sourceAppIcon: '🎨',
      timestamp: new Date(Date.now() - 1000 * 60 * 150),
      isPinned: false,
      colorValue: '#10B981',
    },
  ];

  // Add more items for testing scroll
  const additionalItems: ClipboardItem[] = [];
  const apps = [
    { name: 'Slack', icon: '💬' },
    { name: 'Notion', icon: '📓' },
    { name: 'Discord', icon: '🎮' },
    { name: 'Telegram', icon: '✈️' },
    { name: 'Twitter', icon: '🐦' },
    { name: 'YouTube', icon: '📺' },
  ];

  const sampleTexts = [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
    'Thiết kế UI/UX cho ứng dụng di động',
    'React hooks và state management',
    'TypeScript best practices 2024',
    'Tailwind CSS utilities và customization',
    'Cách tối ưu hiệu suất website',
    'Design system và component library',
    'API integration và error handling',
  ];

  const sampleLinks = [
    'https://tailwindcss.com/docs',
    'https://react.dev/learn',
    'https://typescript.org/docs',
    'https://developer.mozilla.org/en-US/',
    'https://stackoverflow.com/questions',
  ];

  const sampleColors = ['#3B82F6', '#EF4444', '#8B5CF6', '#F59E0B', '#EC4899'];

  for (let i = 9; i <= 30; i++) {
    const app = apps[i % apps.length];
    const typeRandom = Math.random();
    
    let item: ClipboardItem;
    
    if (typeRandom < 0.5) {
      item = {
        id: `${i}`,
        content: sampleTexts[i % sampleTexts.length] + ` (${i})`,
        type: 'text',
        sourceApp: app.name,
        sourceAppIcon: app.icon,
        timestamp: new Date(Date.now() - 1000 * 60 * (150 + i * 10)),
        isPinned: i % 8 === 0,
        tags: i % 5 === 0 ? ['important'] : undefined,
      };
    } else if (typeRandom < 0.75) {
      item = {
        id: `${i}`,
        content: sampleLinks[i % sampleLinks.length],
        type: 'link',
        sourceApp: app.name,
        sourceAppIcon: app.icon,
        timestamp: new Date(Date.now() - 1000 * 60 * (150 + i * 10)),
        isPinned: i % 9 === 0,
      };
    } else {
      item = {
        id: `${i}`,
        content: sampleColors[i % sampleColors.length],
        type: 'color',
        sourceApp: app.name,
        sourceAppIcon: app.icon,
        timestamp: new Date(Date.now() - 1000 * 60 * (150 + i * 10)),
        isPinned: false,
        colorValue: sampleColors[i % sampleColors.length],
      };
    }
    
    additionalItems.push(item);
  }

  return [...baseItems, ...additionalItems];
};

export const mockClipboardItems: ClipboardItem[] = generateMockItems();

export const mockPinboards: Pinboard[] = [
  {
    id: 'p1',
    name: 'Work Resources',
    color: '#0D9488',
    items: [],
  },
  {
    id: 'p2',
    name: 'Code Snippets',
    color: '#8B5CF6',
    items: [],
  },
  {
    id: 'p3',
    name: 'Design Assets',
    color: '#EC4899',
    items: [],
  },
];
