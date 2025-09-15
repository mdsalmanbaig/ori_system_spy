import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Shield, 
  Trash2, 
  RotateCcw, 
  Lock, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Info,
  FileX,
  Database
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface QuarantinedItem {
  id: string;
  name: string;
  type: 'spyware' | 'malware' | 'adware' | 'trojan' | 'keylogger';
  severity: 'low' | 'medium' | 'high' | 'critical';
  originalLocation: string;
  quarantinedDate: Date;
  size: string;
  autoDelete: Date;
}

export const QuarantineManager = () => {
  const { toast } = useToast();
  const [quarantinedItems, setQuarantinedItems] = useState<QuarantinedItem[]>([
    {
      id: '1',
      name: 'Keylogger.exe',
      type: 'keylogger',
      severity: 'critical',
      originalLocation: 'C:\\Windows\\Temp\\kl.exe',
      quarantinedDate: new Date(Date.now() - 3600000),
      size: '2.4 MB',
      autoDelete: new Date(Date.now() + 7 * 24 * 3600000)
    },
    {
      id: '2',
      name: 'Suspicious Registry Entry',
      type: 'spyware',
      severity: 'medium',
      originalLocation: 'HKEY_CURRENT_USER\\Software\\Unknown',
      quarantinedDate: new Date(Date.now() - 7200000),
      size: '12 KB',
      autoDelete: new Date(Date.now() + 6 * 24 * 3600000)
    }
  ]);

  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const restoreItem = (itemId: string) => {
    const item = quarantinedItems.find(i => i.id === itemId);
    if (!item) return;

    setQuarantinedItems(prev => prev.filter(i => i.id !== itemId));
    
    toast({
      title: "🔄 Item Restored",
      description: `${item.name} has been restored to its original location.`,
      variant: "default",
    });
  };

  const deleteItem = (itemId: string) => {
    const item = quarantinedItems.find(i => i.id === itemId);
    if (!item) return;

    setQuarantinedItems(prev => prev.filter(i => i.id !== itemId));
    
    toast({
      title: "🗑️ Item Deleted",
      description: `${item.name} has been permanently deleted.`,
    });
  };

  const deleteAllItems = () => {
    if (quarantinedItems.length === 0) return;
    
    const count = quarantinedItems.length;
    setQuarantinedItems([]);
    
    toast({
      title: "🗑️ All Items Deleted",
      description: `${count} quarantined items have been permanently deleted.`,
    });
  };

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const selectAllItems = () => {
    setSelectedItems(quarantinedItems.map(item => item.id));
  };

  const clearSelection = () => {
    setSelectedItems([]);
  };

  const deleteSelectedItems = () => {
    if (selectedItems.length === 0) return;
    
    setQuarantinedItems(prev => prev.filter(item => !selectedItems.includes(item.id)));
    const count = selectedItems.length;
    setSelectedItems([]);
    
    toast({
      title: "🗑️ Selected Items Deleted",
      description: `${count} selected items have been permanently deleted.`,
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-threat-critical text-threat-critical-foreground';
      case 'high': return 'bg-threat-high text-threat-high-foreground';
      case 'medium': return 'bg-threat-medium text-threat-medium-foreground';
      case 'low': return 'bg-threat-low text-threat-low-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'spyware': return <Database className="w-4 h-4" />;
      case 'malware': return <FileX className="w-4 h-4" />;
      case 'keylogger': return <Lock className="w-4 h-4" />;
      case 'trojan': return <Shield className="w-4 h-4" />;
      case 'adware': return <AlertTriangle className="w-4 h-4" />;
      default: return <Shield className="w-4 h-4" />;
    }
  };

  const getDaysUntilAutoDelete = (autoDeleteDate: Date) => {
    const days = Math.ceil((autoDeleteDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return Math.max(0, days);
  };

  // Auto-delete simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setQuarantinedItems(prev => 
        prev.filter(item => item.autoDelete.getTime() > Date.now())
      );
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const totalSize = quarantinedItems.reduce((acc, item) => {
    const size = parseFloat(item.size);
    const unit = item.size.split(' ')[1];
    const multiplier = unit === 'MB' ? 1024 : 1;
    return acc + (size * multiplier);
  }, 0);

  return (
    <div className="space-y-6">
      {/* Quarantine Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
          <CardContent className="relative p-4 text-center">
            <Lock className="w-8 h-8 text-security-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-security-foreground mb-1">{quarantinedItems.length}</div>
            <div className="text-sm text-security-muted">Items in Quarantine</div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
          <CardContent className="relative p-4 text-center">
            <AlertTriangle className="w-8 h-8 text-live-critical mx-auto mb-2" />
            <div className="text-2xl font-bold text-security-foreground mb-1">
              {quarantinedItems.filter(i => i.severity === 'critical').length}
            </div>
            <div className="text-sm text-security-muted">Critical Threats</div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
          <CardContent className="relative p-4 text-center">
            <Database className="w-8 h-8 text-live-pulse mx-auto mb-2" />
            <div className="text-2xl font-bold text-security-foreground mb-1">
              {totalSize > 1024 ? `${(totalSize / 1024).toFixed(1)} MB` : `${totalSize.toFixed(0)} KB`}
            </div>
            <div className="text-sm text-security-muted">Total Size</div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
          <CardContent className="relative p-4 text-center">
            <Clock className="w-8 h-8 text-live-warning mx-auto mb-2" />
            <div className="text-2xl font-bold text-security-foreground mb-1">
              {Math.min(...quarantinedItems.map(i => getDaysUntilAutoDelete(i.autoDelete)))}
            </div>
            <div className="text-sm text-security-muted">Days to Auto-Delete</div>
          </CardContent>
        </Card>
      </div>

      {/* Auto-Delete Warning */}
      <Alert className="border-live-warning bg-live-warning/10 backdrop-blur-md">
        <Info className="h-4 w-4 text-live-warning" />
        <AlertDescription className="text-live-warning">
          Items in quarantine are automatically deleted after 7 days for security. 
          Restore items you want to keep before auto-deletion.
        </AlertDescription>
      </Alert>

      {/* Quarantine Management */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
        <CardHeader className="relative">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-security-foreground">
              <div className="p-2 bg-security-accent/20 rounded-lg">
                <Shield className="w-5 h-5 text-security-accent" />
              </div>
              Quarantine Manager
              {selectedItems.length > 0 && (
                <Badge className="bg-security-accent text-security-accent-foreground">
                  {selectedItems.length} selected
                </Badge>
              )}
            </CardTitle>
            <div className="flex gap-2">
              {quarantinedItems.length > 0 && (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={selectedItems.length === quarantinedItems.length ? clearSelection : selectAllItems}
                    className="border-glass-border bg-glass-bg"
                  >
                    {selectedItems.length === quarantinedItems.length ? 'Clear Selection' : 'Select All'}
                  </Button>
                  {selectedItems.length > 0 && (
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={deleteSelectedItems}
                      className="shadow-shadow-glow-danger"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete Selected
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={deleteAllItems}
                    className="shadow-shadow-glow-danger"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete All
                  </Button>
                </>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative">
          {quarantinedItems.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-live-pulse mx-auto mb-4 animate-live-pulse" />
              <p className="text-live-pulse font-medium text-lg">Quarantine is Empty</p>
              <p className="text-security-muted text-sm">No threats currently quarantined</p>
            </div>
          ) : (
            <div className="space-y-3">
              {quarantinedItems.map((item) => (
                <div 
                  key={item.id}
                  className={`relative overflow-hidden flex items-center justify-between p-4 bg-glass-bg rounded-lg border transition-all cursor-pointer ${
                    selectedItems.includes(item.id) 
                      ? 'border-security-accent bg-security-accent/10' 
                      : 'border-glass-border hover:border-glass-border-hover'
                  }`}
                  onClick={() => toggleItemSelection(item.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${item.severity === 'critical' ? 'bg-live-critical/20' : 'bg-security-accent/20'}`}>
                      {getTypeIcon(item.type)}
                    </div>
                    <div>
                      <p className="font-medium text-security-foreground">{item.name}</p>
                      <p className="text-xs text-security-muted">{item.originalLocation}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-xs text-live-warning">
                          Quarantined: {item.quarantinedDate.toLocaleString()}
                        </p>
                        <span className="text-security-muted">•</span>
                        <p className="text-xs text-security-muted">Size: {item.size}</p>
                        <span className="text-security-muted">•</span>
                        <p className="text-xs text-live-warning">
                          Auto-delete in {getDaysUntilAutoDelete(item.autoDelete)} days
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={getSeverityColor(item.severity)}>
                      {item.severity.toUpperCase()}
                    </Badge>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          restoreItem(item.id);
                        }}
                        className="bg-security-accent hover:bg-security-accent/90 shadow-shadow-glow-primary"
                      >
                        <RotateCcw className="w-4 h-4 mr-1" />
                        Restore
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteItem(item.id);
                        }}
                        className="shadow-shadow-glow-danger"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  {selectedItems.includes(item.id) && (
                    <div className="absolute inset-0 border-2 border-security-accent/50 rounded-lg pointer-events-none" />
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};