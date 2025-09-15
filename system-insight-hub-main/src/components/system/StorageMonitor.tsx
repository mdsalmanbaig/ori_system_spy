import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  HardDrive,
  FileText,
  Activity,
  AlertTriangle,
  CheckCircle,
  Thermometer,
  Zap,
  RotateCcw
} from 'lucide-react';

export const StorageMonitor = () => {
  const [storageDevices, setStorageDevices] = useState([
    {
      name: 'Samsung 980 PRO NVMe SSD',
      drive: 'C:',
      type: 'NVMe SSD',
      capacity: 1000,
      used: 780,
      free: 220,
      health: 98,
      temperature: 45,
      readSpeed: 7000,
      writeSpeed: 5000,
      smart: {
        powerOnHours: 2456,
        powerCycles: 892,
        reallocatedSectors: 0,
        pendingSectors: 0,
        status: 'Good'
      }
    },
    {
      name: 'WD Black 2TB HDD',
      drive: 'D:',
      type: 'HDD',
      capacity: 2000,
      used: 1200,
      free: 800,
      health: 95,
      temperature: 38,
      readSpeed: 180,
      writeSpeed: 160,
      smart: {
        powerOnHours: 8920,
        powerCycles: 1245,
        reallocatedSectors: 2,
        pendingSectors: 0,
        status: 'Good'
      }
    }
  ]);

  const [diskActivity, setDiskActivity] = useState({
    readSpeed: 125.5,
    writeSpeed: 89.2,
    activeTime: 45,
    queueDepth: 2
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setDiskActivity(prev => ({
        readSpeed: Number((Math.random() * 200 + 50).toFixed(1)),
        writeSpeed: Number((Math.random() * 150 + 30).toFixed(1)),
        activeTime: Math.floor(Math.random() * 30) + 20,
        queueDepth: Math.floor(Math.random() * 5) + 1
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getHealthColor = (health: number) => {
    if (health >= 95) return 'text-accent';
    if (health >= 80) return 'text-warning';
    return 'text-destructive';
  };

  const getHealthVariant = (health: number) => {
    if (health >= 95) return 'secondary';
    if (health >= 80) return 'outline';
    return 'destructive';
  };

  const runDiskCheck = (drive: string) => {
    console.log(`Running disk check for ${drive}...`);
  };

  const optimizeDrive = (drive: string) => {
    console.log(`Optimizing ${drive}...`);
  };

  return (
    <div className="space-y-6">
      {/* Disk Activity Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card shadow-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Read Speed</CardTitle>
            <Activity className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              {diskActivity.readSpeed} MB/s
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Write Speed</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {diskActivity.writeSpeed} MB/s
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Time</CardTitle>
            <Zap className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">
              {diskActivity.activeTime}%
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Queue Depth</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {diskActivity.queueDepth}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Storage Devices */}
      {storageDevices.map((device, index) => (
        <Card key={index} className="bg-card shadow-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <HardDrive className="h-6 w-6 text-storage" />
                <div>
                  <CardTitle className="text-lg">{device.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {device.drive} • {device.type}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={getHealthVariant(device.health)}>
                  Health: {device.health}%
                </Badge>
                <Button variant="outline" size="sm" onClick={() => runDiskCheck(device.drive)}>
                  Check Disk
                </Button>
                <Button variant="outline" size="sm" onClick={() => optimizeDrive(device.drive)}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Optimize
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Storage Usage */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Storage Usage</span>
                <span className="text-sm text-muted-foreground">
                  {device.used}GB / {device.capacity}GB
                </span>
              </div>
              <Progress 
                value={(device.used / device.capacity) * 100} 
                className="h-3"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {device.free}GB free space available
              </p>
            </div>

            {/* Performance & Health */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-3">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  Performance
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Max Read:</span>
                    <span>{device.readSpeed} MB/s</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Max Write:</span>
                    <span>{device.writeSpeed} MB/s</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Temperature:</span>
                    <span className="flex items-center gap-1">
                      <Thermometer className="h-3 w-3" />
                      {device.temperature}°C
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Health Status
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Overall:</span>
                    <Badge variant={getHealthVariant(device.health)} className="text-xs">
                      {device.smart.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Health Score:</span>
                    <span className={getHealthColor(device.health)}>
                      {device.health}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  S.M.A.R.T. Data
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Power On:</span>
                    <span>{device.smart.powerOnHours}h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Power Cycles:</span>
                    <span>{device.smart.powerCycles}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bad Sectors:</span>
                    <span className={device.smart.reallocatedSectors > 0 ? 'text-warning' : 'text-accent'}>
                      {device.smart.reallocatedSectors}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};