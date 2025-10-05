import { useState } from 'react';
import { ClipboardHistory } from './components/ClipboardHistory';
import { PinboardsView } from './components/PinboardsView';
import { SettingsView } from './components/SettingsView';
import { ClipboardItem, Pinboard } from './types/clipboard';
import { mockClipboardItems, mockPinboards } from './lib/mockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { ClipboardList, FolderOpen, Settings, Zap } from 'lucide-react';
import { toast, Toaster } from 'sonner@2.0.3';
import { Badge } from './components/ui/badge';

export default function App() {
  const [items, setItems] = useState<ClipboardItem[]>(mockClipboardItems);
  const [pinboards, setPinboards] = useState<Pinboard[]>(mockPinboards);
  const [activeTab, setActiveTab] = useState('history');

  const handlePin = (id: string) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, isPinned: !item.isPinned } : item
      )
    );
    const item = items.find((i) => i.id === id);
    if (item) {
      toast.success(item.isPinned ? 'Đã bỏ ghim' : 'Đã ghim mục');
    }
  };

  const handleDelete = (id: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
    toast.success('Đã xóa mục');
  };

  const handleCopy = (id: string) => {
    const item = items.find((i) => i.id === id);
    if (item) {
      navigator.clipboard.writeText(item.content);
    }
  };

  const handleCreatePinboard = (name: string) => {
    const newPinboard: Pinboard = {
      id: `p${pinboards.length + 1}`,
      name,
      color: '#0D9488',
      items: [],
    };
    setPinboards((prev) => [...prev, newPinboard]);
    toast.success(`Đã tạo Pinboard "${name}"`);
  };

  const handleDeletePinboard = (id: string) => {
    const pinboard = pinboards.find((p) => p.id === id);
    setPinboards((prev) => prev.filter((p) => p.id !== id));
    if (pinboard) {
      toast.success(`Đã xóa Pinboard "${pinboard.name}"`);
    }
  };

  const pinnedCount = items.filter((item) => item.isPinned).length;

  return (
    <div className="size-full flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl h-[700px] min-h-[500px] max-h-[90vh] bg-card rounded-2xl shadow-2xl border border-border overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 px-6 py-4 border-b border-border bg-gradient-to-r from-[#0D9488]/10 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0D9488] flex items-center justify-center shadow-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl">Universal Clipboard History</h1>
                <p className="text-sm text-muted-foreground">
                  Liền mạch • Tập trung • Bảo mật
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-[#10B981] text-white">
                <div className="w-2 h-2 rounded-full bg-white mr-1.5" />
                Đã đồng bộ
              </Badge>
              <kbd className="px-2 py-1 text-xs bg-muted rounded border border-border">
                ⌘⇧C
              </kbd>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col gap-0 min-h-0">
          <div className="flex-shrink-0 border-b border-border px-6">
            <TabsList className="w-full justify-start bg-transparent h-12">
              <TabsTrigger
                value="history"
                className="data-[state=active]:bg-background data-[state=active]:shadow-sm"
              >
                <ClipboardList className="h-4 w-4 mr-2" />
                Lịch sử
                <Badge variant="secondary" className="ml-2">
                  {items.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="pinboards"
                className="data-[state=active]:bg-background data-[state=active]:shadow-sm"
              >
                <FolderOpen className="h-4 w-4 mr-2" />
                Pinboards
                {pinnedCount > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {pinnedCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger
                value="settings"
                className="data-[state=active]:bg-background data-[state=active]:shadow-sm"
              >
                <Settings className="h-4 w-4 mr-2" />
                Cài đặt
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 min-h-0 overflow-hidden">
            <TabsContent value="history" className="h-full m-0 flex flex-col">
              <ClipboardHistory
                items={items}
                onPin={handlePin}
                onDelete={handleDelete}
                onCopy={handleCopy}
                onOpenSettings={() => setActiveTab('settings')}
              />
            </TabsContent>

            <TabsContent value="pinboards" className="h-full m-0 flex flex-col">
              <PinboardsView
                pinboards={pinboards}
                items={items}
                onCreatePinboard={handleCreatePinboard}
                onDeletePinboard={handleDeletePinboard}
              />
            </TabsContent>

            <TabsContent value="settings" className="h-full m-0 flex flex-col">
              <SettingsView />
            </TabsContent>
          </div>
        </Tabs>
      </div>

      <Toaster position="top-center" />
    </div>
  );
}
