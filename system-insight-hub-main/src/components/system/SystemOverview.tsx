import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Cpu, 
  MemoryStick, 
  HardDrive, 
  Wifi, 
  Thermometer,
  Zap,
  Monitor,
  Activity,
  Settings,
  Gauge,
  AlertTriangle,
  CheckCircle,
  Power,
  RefreshCw
} from 'lucide-react';

export const SystemOverview = () => {
  const [systemData, setSystemData] = useState({
    cpu: { usage: 45, model: 'Intel Core i7-12700K', cores: 12, threads: 20 },
    gpu: { usage: 32, model: 'NVIDIA RTX 4070', memory: '12GB GDDR6X', temp: 68 },
    ram: { usage: 67, total: 32, used: 21.4, available: 10.6 },
    storage: { usage: 78, total: 1000, used: 780, free: 220 },
    network: { download: 125.3, upload: 45.7, ping: 12 },
    temp: { cpu: 72, gpu: 68, motherboard: 45 }
  });

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setSystemData(prev => ({
        ...prev,
        cpu: { ...prev.cpu, usage: Math.floor(Math.random() * 30) + 20 },
        gpu: { ...prev.gpu, usage: Math.floor(Math.random() * 40) + 15 },
        ram: { ...prev.ram, usage: Math.floor(Math.random() * 20) + 60 },
        temp: {
          cpu: Math.floor(Math.random() * 15) + 65,
          gpu: Math.floor(Math.random() * 10) + 60,
          motherboard: Math.floor(Math.random() * 10) + 40
        }
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (usage: number) => {
    if (usage < 50) return 'text-accent';
    if (usage < 80) return 'text-warning';
    return 'text-destructive';
  };

  const getProgressColor = (usage: number) => {
    if (usage < 50) return 'bg-accent';
    if (usage < 80) return 'bg-warning';
    return 'bg-destructive';
  };

  const [isOptimizing, setIsOptimizing] = useState(false);
  const [systemStatus, setSystemStatus] = useState('Healthy');

  const optimizeSystem = async () => {
    setIsOptimizing(true);
    // Simulate optimization process
    await new Promise(resolve => setTimeout(resolve, 3000));
    setSystemStatus('Optimized');
    setIsOptimizing(false);
  };

  const runDiagnostic = () => {
    console.log('Running system diagnostic...');
  };

  const shutdownSystem = () => {
    console.log('Initiating system shutdown...');
  };

  const restartSystem = () => {
    console.log('Restarting system...');
  };

  return (
    <div className="space-y-6">
      {/* System Control Panel */}
      <Card className="bg-gradient-tech shadow-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Activity className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="text-lg">System Control Center</CardTitle>
                <p className="text-sm text-muted-foreground">Status: {systemStatus}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={runDiagnostic} variant="outline" size="sm">
                <Gauge className="h-4 w-4 mr-2" />
                Diagnostic
              </Button>
              <Button 
                onClick={optimizeSystem} 
                disabled={isOptimizing}
                className="bg-gradient-success"
                size="sm"
              >
                <Settings className={`h-4 w-4 mr-2 ${isOptimizing ? 'animate-spin' : ''}`} />
                {isOptimizing ? 'Optimizing...' : 'Optimize'}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-accent" />
                <span className="text-sm">Performance: Excellent</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-warning" />
                <span className="text-sm">Disk: Needs attention</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={restartSystem} variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Restart
              </Button>
              <Button onClick={shutdownSystem} variant="destructive" size="sm">
                <Power className="h-4 w-4 mr-2" />
                Shutdown
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Enhanced CPU Card */}
        <Card className="bg-card shadow-card border-border hover:shadow-glow transition-all duration-300 group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CPU Performance</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {systemData.temp.cpu > 80 ? 'Hot' : systemData.temp.cpu > 60 ? 'Warm' : 'Cool'}
              </Badge>
              <Cpu className="h-4 w-4 text-cpu" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              <span className={getStatusColor(systemData.cpu.usage)}>
                {systemData.cpu.usage}%
              </span>
            </div>
            <Progress 
              value={systemData.cpu.usage} 
              className="mb-3 h-2"
            />
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-muted-foreground">Model</p>
                  <p className="font-medium">{systemData.cpu.model}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Cores/Threads</p>
                  <p className="font-medium">{systemData.cpu.cores}/{systemData.cpu.threads}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Temperature</p>
                  <p className="font-medium">{systemData.temp.cpu}°C</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Frequency</p>
                  <p className="font-medium">3.8 GHz</p>
                </div>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity pt-2">
                <Button size="sm" variant="outline" className="w-full">
                  <Settings className="h-3 w-3 mr-1" />
                  CPU Settings
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced GPU Card */}
        <Card className="bg-card shadow-card border-border hover:shadow-glow transition-all duration-300 group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">GPU Performance</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {systemData.gpu.usage > 80 ? 'Gaming' : systemData.gpu.usage > 50 ? 'Active' : 'Idle'}
              </Badge>
              <Monitor className="h-4 w-4 text-gpu" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              <span className={getStatusColor(systemData.gpu.usage)}>
                {systemData.gpu.usage}%
              </span>
            </div>
            <Progress 
              value={systemData.gpu.usage} 
              className="mb-3 h-2"
            />
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-muted-foreground">Model</p>
                  <p className="font-medium">{systemData.gpu.model}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">VRAM</p>
                  <p className="font-medium">{systemData.gpu.memory}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Temperature</p>
                  <p className="font-medium">{systemData.gpu.temp}°C</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Clock</p>
                  <p className="font-medium">2100 MHz</p>
                </div>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity pt-2">
                <Button size="sm" variant="outline" className="w-full">
                  <Monitor className="h-3 w-3 mr-1" />
                  GPU Settings
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced RAM Card */}
        <Card className="bg-card shadow-card border-border hover:shadow-glow transition-all duration-300 group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Memory Usage</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                DDR4
              </Badge>
              <MemoryStick className="h-4 w-4 text-ram" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              <span className={getStatusColor(systemData.ram.usage)}>
                {systemData.ram.usage}%
              </span>
            </div>
            <Progress 
              value={systemData.ram.usage} 
              className="mb-3 h-2"
            />
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-muted-foreground">Used</p>
                  <p className="font-medium">{systemData.ram.used}GB</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Available</p>
                  <p className="font-medium">{systemData.ram.available}GB</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Speed</p>
                  <p className="font-medium">3200 MHz</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Type</p>
                  <p className="font-medium">DDR4</p>
                </div>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity pt-2">
                <Button size="sm" variant="outline" className="w-full">
                  <MemoryStick className="h-3 w-3 mr-1" />
                  Clear Cache
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Storage Card */}
        <Card className="bg-card shadow-card border-border hover:shadow-glow transition-all duration-300 group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Health</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                SSD
              </Badge>
              <HardDrive className="h-4 w-4 text-storage" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              <span className={getStatusColor(systemData.storage.usage)}>
                {systemData.storage.usage}%
              </span>
            </div>
            <Progress 
              value={systemData.storage.usage} 
              className="mb-3 h-2"
            />
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-muted-foreground">Used</p>
                  <p className="font-medium">{systemData.storage.used}GB</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Free</p>
                  <p className="font-medium">{systemData.storage.free}GB</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Health</p>
                  <p className="font-medium text-accent">98%</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Type</p>
                  <p className="font-medium">NVMe</p>
                </div>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity pt-2">
                <Button size="sm" variant="outline" className="w-full">
                  <HardDrive className="h-3 w-3 mr-1" />
                  Optimize
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Network Card */}
        <Card className="bg-card shadow-card border-border hover:shadow-glow transition-all duration-300 group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Network Status</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                Wi-Fi 6E
              </Badge>
              <Wifi className="h-4 w-4 text-network" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Download</span>
                <span className="text-lg font-bold text-accent">
                  {systemData.network.download} Mbps
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Upload</span>
                <span className="text-lg font-bold text-primary">
                  {systemData.network.upload} Mbps
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Ping</span>
                <span className="text-lg font-bold text-foreground">
                  {systemData.network.ping}ms
                </span>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity pt-2">
                <Button size="sm" variant="outline" className="w-full">
                  <Wifi className="h-3 w-3 mr-1" />
                  Speed Test
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Temperature Card */}
        <Card className="bg-card shadow-card border-border hover:shadow-glow transition-all duration-300 group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Thermal</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                Normal
              </Badge>
              <Thermometer className="h-4 w-4 text-temp" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">CPU</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold">{systemData.temp.cpu}°C</span>
                  <Badge variant={systemData.temp.cpu > 80 ? "destructive" : "secondary"} className="text-xs">
                    {systemData.temp.cpu > 80 ? 'Hot' : systemData.temp.cpu > 60 ? 'Warm' : 'Cool'}
                  </Badge>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">GPU</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold">{systemData.temp.gpu}°C</span>
                  <Badge variant={systemData.temp.gpu > 80 ? "destructive" : "secondary"} className="text-xs">
                    {systemData.temp.gpu > 80 ? 'Hot' : systemData.temp.gpu > 60 ? 'Warm' : 'Cool'}
                  </Badge>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Motherboard</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold">{systemData.temp.motherboard}°C</span>
                  <Badge variant={systemData.temp.motherboard > 60 ? "destructive" : "secondary"} className="text-xs">
                    Normal
                  </Badge>
                </div>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity pt-2">
                <Button size="sm" variant="outline" className="w-full">
                  <Thermometer className="h-3 w-3 mr-1" />
                  Fan Control
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};