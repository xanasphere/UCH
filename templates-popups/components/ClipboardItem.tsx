import { useState } from 'react';
import { ClipboardItem as ClipboardItemType } from '../types/clipboard';
import { Copy, Pin, Trash2, MoreVertical, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { toast } from 'sonner@2.0.3';

interface ClipboardItemProps {
  item: ClipboardItemType;
  onPin: (id: string) => void;
  onDelete: (id: string) => void;
  onCopy: (id: string) => void;
}

export function ClipboardItem({ item, onPin, onDelete, onCopy }: ClipboardItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showCopied, setShowCopied] = useState(false);

  const handleCopy = () => {
    onCopy(item.id);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 1000);
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Vừa xong';
    if (minutes < 60) return `${minutes} phút trước`;
    if (hours < 24) return `${hours} giờ trước`;
    return `${days} ngày trước`;
  };

  const truncateContent = (content: string, maxLength = 80) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  const handleTextTransform = (type: 'uppercase' | 'lowercase' | 'plain') => {
    let transformed = item.content;
    if (type === 'uppercase') transformed = item.content.toUpperCase();
    if (type === 'lowercase') transformed = item.content.toLowerCase();
    
    navigator.clipboard.writeText(transformed);
    toast.success(`Đã chuyển đổi và sao chép ${type === 'plain' ? 'văn bản thuần' : type}`);
  };

  return (
    <div
      className="relative group border-b border-border last:border-b-0 hover:bg-accent/50 transition-colors duration-150"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start gap-3 p-3 cursor-pointer" onClick={handleCopy}>
        {/* Source App Icon */}
        <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg bg-muted">
          <span className="text-lg">{item.sourceAppIcon}</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex-1 min-w-0">
              {item.type === 'color' && item.colorValue && (
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-6 h-6 rounded border border-border"
                    style={{ backgroundColor: item.colorValue }}
                  />
                  <span className="text-sm">{item.content}</span>
                </div>
              )}
              {item.type === 'image' && item.imageUrl && (
                <div className="mb-2">
                  <img
                    src={item.imageUrl}
                    alt="Clipboard"
                    className="w-full max-w-xs h-32 object-cover rounded-lg border border-border"
                  />
                </div>
              )}
              {item.type !== 'color' && item.type !== 'image' && (
                <p className="text-sm break-words whitespace-pre-wrap">
                  {truncateContent(item.content)}
                </p>
              )}
            </div>
            
            {item.isPinned && !isHovered && (
              <Pin className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B] flex-shrink-0" />
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{item.sourceApp}</span>
            <span>•</span>
            <span>{formatTimestamp(item.timestamp)}</span>
            {item.tags && item.tags.length > 0 && (
              <>
                <span>•</span>
                <div className="flex gap-1">
                  {item.tags.map((tag) => (
                    <span key={tag} className="px-1.5 py-0.5 bg-muted rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Action Buttons - Show on Hover */}
        {isHovered && (
          <div className="flex items-center gap-1 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onPin(item.id)}
              title={item.isPinned ? 'Bỏ ghim' : 'Ghim'}
            >
              <Pin className={`h-4 w-4 ${item.isPinned ? 'fill-[#F59E0B] text-[#F59E0B]' : ''}`} />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={handleCopy}>
                  <Copy className="mr-2 h-4 w-4" />
                  Sao chép
                </DropdownMenuItem>
                
                {item.type === 'text' && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleTextTransform('plain')}>
                      Dán dưới dạng văn bản thuần
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleTextTransform('uppercase')}>
                      Chuyển thành CHỮ HOA
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleTextTransform('lowercase')}>
                      Chuyển thành chữ thường
                    </DropdownMenuItem>
                  </>
                )}

                {item.type === 'link' && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => {
                      window.open(item.content, '_blank');
                    }}>
                      Mở trong trình duyệt
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => {
                      toast.success('Tính năng QR Code đang được phát triển');
                    }}>
                      Tạo mã QR
                    </DropdownMenuItem>
                  </>
                )}

                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => onDelete(item.id)}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Xóa
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>

      {/* Copied Feedback */}
      {showCopied && (
        <div className="absolute inset-0 bg-[#0D9488]/10 flex items-center justify-center pointer-events-none">
          <div className="flex items-center gap-2 bg-[#0D9488] text-white px-4 py-2 rounded-lg shadow-lg">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-sm">Đã sao chép</span>
          </div>
        </div>
      )}
    </div>
  );
}
