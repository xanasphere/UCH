import { useState } from 'react';
import { Pinboard, ClipboardItem } from '../types/clipboard';
import { Plus, Folder, MoreVertical, Trash2, Edit2, Grid3x3 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

interface PinboardsViewProps {
  pinboards: Pinboard[];
  items: ClipboardItem[];
  onCreatePinboard: (name: string) => void;
  onDeletePinboard: (id: string) => void;
}

export function PinboardsView({
  pinboards,
  items,
  onCreatePinboard,
  onDeletePinboard,
}: PinboardsViewProps) {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newPinboardName, setNewPinboardName] = useState('');

  const handleCreate = () => {
    if (newPinboardName.trim()) {
      onCreatePinboard(newPinboardName);
      setNewPinboardName('');
      setShowCreateDialog(false);
    }
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-border bg-background">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="mb-1">Pinboards</h2>
            <p className="text-sm text-muted-foreground">
              Tổ chức và quản lý các mục đã ghim của bạn
            </p>
          </div>
          <Button
            onClick={() => setShowCreateDialog(true)}
            size="sm"
            className="bg-[#0D9488] hover:bg-[#0D9488]/90"
          >
            <Plus className="h-4 w-4 mr-2" />
            Tạo mới
          </Button>
        </div>
      </div>

      {/* Pinboards Grid */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          {pinboards.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <Folder className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mb-2">Chưa có Pinboard nào</h3>
              <p className="text-sm text-muted-foreground max-w-xs mb-4">
                Tạo Pinboard để tổ chức các mục clipboard của bạn thành các nhóm
              </p>
              <Button
                onClick={() => setShowCreateDialog(true)}
                className="bg-[#0D9488] hover:bg-[#0D9488]/90"
              >
                <Plus className="h-4 w-4 mr-2" />
                Tạo Pinboard đầu tiên
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pinboards.map((pinboard) => (
                <Card key={pinboard.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <div
                          className="w-4 h-4 rounded flex-shrink-0"
                          style={{ backgroundColor: pinboard.color }}
                        />
                        <CardTitle className="truncate">{pinboard.name}</CardTitle>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit2 className="mr-2 h-4 w-4" />
                            Đổi tên
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => onDeletePinboard(pinboard.id)}
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Xóa
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Grid3x3 className="h-4 w-4" />
                      <span>{pinboard.items.length} mục</span>
                    </div>
                    {pinboard.items.length > 0 && (
                      <div className="mt-3 space-y-1">
                        {pinboard.items.slice(0, 3).map((item) => (
                          <div
                            key={item.id}
                            className="text-xs text-muted-foreground truncate p-2 bg-muted/50 rounded"
                          >
                            {item.content.substring(0, 50)}
                            {item.content.length > 50 ? '...' : ''}
                          </div>
                        ))}
                        {pinboard.items.length > 3 && (
                          <div className="text-xs text-muted-foreground text-center pt-1">
                            +{pinboard.items.length - 3} mục khác
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Suggested Items to Pin */}
          {items.filter((item) => item.isPinned).length > 0 && (
            <div className="mt-8">
              <h3 className="mb-3">Mục đã ghim</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Kéo và thả các mục này vào Pinboard để tổ chức
              </p>
              <div className="grid grid-cols-1 gap-2">
                {items
                  .filter((item) => item.isPinned)
                  .slice(0, 5)
                  .map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg border border-border hover:bg-muted transition-colors cursor-move"
                    >
                      <span className="text-lg">{item.sourceAppIcon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{item.content}</p>
                        <p className="text-xs text-muted-foreground">{item.sourceApp}</p>
                      </div>
                      <Badge variant="secondary" className="flex-shrink-0">
                        {item.type}
                      </Badge>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Pinboard Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tạo Pinboard mới</DialogTitle>
            <DialogDescription>
              Đặt tên cho Pinboard của bạn để bắt đầu tổ chức các mục clipboard.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              placeholder="Nhập tên Pinboard..."
              value={newPinboardName}
              onChange={(e) => setNewPinboardName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Hủy
            </Button>
            <Button
              onClick={handleCreate}
              disabled={!newPinboardName.trim()}
              className="bg-[#0D9488] hover:bg-[#0D9488]/90"
            >
              Tạo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
