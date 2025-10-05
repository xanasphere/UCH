import { useState, useMemo } from 'react';
import { ClipboardItem as ClipboardItemType, ClipboardItemType as ItemType } from '../types/clipboard';
import { ClipboardItem } from './ClipboardItem';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Search, Settings, Type, Link, Image, Palette, Star } from 'lucide-react';
import { Badge } from './ui/badge';

interface ClipboardHistoryProps {
  items: ClipboardItemType[];
  onPin: (id: string) => void;
  onDelete: (id: string) => void;
  onCopy: (id: string) => void;
  onOpenSettings: () => void;
}

export function ClipboardHistory({
  items,
  onPin,
  onDelete,
  onCopy,
  onOpenSettings,
}: ClipboardHistoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<ItemType | 'pinned' | 'all'>('all');

  const filteredItems = useMemo(() => {
    let filtered = items;

    // Apply type filter
    if (activeFilter === 'pinned') {
      filtered = filtered.filter((item) => item.isPinned);
    } else if (activeFilter !== 'all') {
      filtered = filtered.filter((item) => item.type === activeFilter);
    }

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.content.toLowerCase().includes(query) ||
          item.sourceApp.toLowerCase().includes(query) ||
          item.tags?.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [items, activeFilter, searchQuery]);

  const pinnedItems = filteredItems.filter((item) => item.isPinned);
  const historyItems = filteredItems.filter((item) => !item.isPinned);

  const filters = [
    { id: 'text' as const, icon: Type, label: 'T', tooltip: 'Text' },
    { id: 'link' as const, icon: Link, label: '🔗', tooltip: 'Link' },
    { id: 'image' as const, icon: Image, label: '🖼️', tooltip: 'Image' },
    { id: 'color' as const, icon: Palette, label: '🎨', tooltip: 'Color' },
    { id: 'pinned' as const, icon: Star, label: '⭐', tooltip: 'Pinned' },
  ];

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-border bg-background">
        <div className="flex items-center gap-2 mb-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Tìm kiếm theo từ khóa, tag, hoặc ứng dụng..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-input-background border-none"
            />
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenSettings}
            title="Cài đặt"
          >
            <Settings className="h-5 w-5" />
          </Button>
        </div>

        {/* Quick Filters */}
        <div className="flex items-center gap-2">
          <Button
            variant={activeFilter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveFilter('all')}
            className={activeFilter === 'all' ? 'bg-[#0D9488] hover:bg-[#0D9488]/90' : ''}
          >
            Tất cả
          </Button>
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter(filter.id)}
              title={filter.tooltip}
              className={
                activeFilter === filter.id
                  ? 'bg-[#0D9488] hover:bg-[#0D9488]/90 min-w-[2.5rem]'
                  : 'min-w-[2.5rem]'
              }
            >
              {filter.label}
            </Button>
          ))}
        </div>

        {/* Results count */}
        {searchQuery && (
          <div className="mt-2 text-xs text-muted-foreground">
            Tìm thấy {filteredItems.length} kết quả
          </div>
        )}
      </div>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto">
        <div className="divide-y divide-border">
          {/* Pinned Section */}
          {pinnedItems.length > 0 && (
            <div>
              <div className="sticky top-0 bg-background/95 backdrop-blur-sm px-4 py-2 border-b border-border">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-[#F59E0B] fill-[#F59E0B]" />
                  <span className="text-xs">Đã ghim</span>
                  <Badge variant="secondary" className="ml-auto">
                    {pinnedItems.length}
                  </Badge>
                </div>
              </div>
              {pinnedItems.map((item) => (
                <ClipboardItem
                  key={item.id}
                  item={item}
                  onPin={onPin}
                  onDelete={onDelete}
                  onCopy={onCopy}
                />
              ))}
            </div>
          )}

          {/* History Section */}
          {historyItems.length > 0 && (
            <div>
              {pinnedItems.length > 0 && (
                <div className="sticky top-0 bg-background/95 backdrop-blur-sm px-4 py-2 border-b border-border">
                  <div className="flex items-center gap-2">
                    <span className="text-xs">Lịch sử</span>
                    <Badge variant="secondary" className="ml-auto">
                      {historyItems.length}
                    </Badge>
                  </div>
                </div>
              )}
              {historyItems.map((item) => (
                <ClipboardItem
                  key={item.id}
                  item={item}
                  onPin={onPin}
                  onDelete={onDelete}
                  onCopy={onCopy}
                />
              ))}
            </div>
          )}

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mb-2">Không tìm thấy kết quả</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                {searchQuery
                  ? 'Thử tìm kiếm với từ khóa khác'
                  : 'Lịch sử clipboard của bạn sẽ xuất hiện ở đây'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
