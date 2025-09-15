import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Monitor, 
  Cpu, 
  HardDrive, 
  Wifi, 
  Volume2, 
  Thermometer,
  Activity,
  Settings,
  RefreshCw,
  Zap,
  MemoryStick,
  Gauge,
  Shield
} from 'lucide-react';
import { SystemOverview } from './system/SystemOverview';
import { PerformanceMonitor } from './system/PerformanceMonitorEnhanced';
import { NetworkMonitor } from './system/NetworkMonitor';
import { StorageMonitor } from './system/StorageMonitor';
import { SystemHealth } from './system/SystemHealth';
import { AudioControl } from './system/AudioControl';
import { SystemSettings } from './system/SystemSettings';
import { SpywareDetection } from './system/SpywareDetection';

export const SystemDashboard = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [activeTab, setActiveTab] = useState('security');

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate refresh delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastUpdate(new Date());
    setIsRefreshing(false);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-security-accent rounded-lg shadow-glow">
              <Shield className="h-6 w-6 text-security-accent-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-security-accent to-primary-glow bg-clip-text text-transparent">
                System Spyware Detection
              </h1>
              <p className="text-muted-foreground">
                Advanced security monitoring and threat protection
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="px-3 py-1">
              Last updated: {lastUpdate.toLocaleTimeString()}
            </Badge>
            <Button 
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="bg-gradient-primary hover:bg-gradient-primary/90"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Main Dashboard */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-7 bg-card border border-border">
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <Gauge className="h-4 w-4" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="network" className="flex items-center gap-2">
            <Wifi className="h-4 w-4" />
            Network
          </TabsTrigger>
          <TabsTrigger value="storage" className="flex items-center gap-2">
            <HardDrive className="h-4 w-4" />
            Storage
          </TabsTrigger>
          <TabsTrigger value="health" className="flex items-center gap-2">
            <Thermometer className="h-4 w-4" />
            Health
          </TabsTrigger>
          <TabsTrigger value="audio" className="flex items-center gap-2">
            <Volume2 className="h-4 w-4" />
            Audio
          </TabsTrigger>
        </TabsList>

        <TabsContent value="security" className="space-y-6">
          <SpywareDetection />
        </TabsContent>

        <TabsContent value="overview" className="space-y-6">
          <SystemOverview />
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <PerformanceMonitor />
        </TabsContent>

        <TabsContent value="network" className="space-y-6">
          <NetworkMonitor />
        </TabsContent>

        <TabsContent value="storage" className="space-y-6">
          <StorageMonitor />
        </TabsContent>

        <TabsContent value="health" className="space-y-6">
          <SystemHealth />
        </TabsContent>

        <TabsContent value="audio" className="space-y-6">
          <AudioControl />
        </TabsContent>
      </Tabs>
    </div>
  );
};