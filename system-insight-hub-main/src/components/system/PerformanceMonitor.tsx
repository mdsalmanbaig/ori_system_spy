import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Activity,
  Cpu,
  MemoryStick,
  Gauge,
  TrendingUp,
  Play,
  Square,
  RotateCcw
} from 'lucide-react';

export const PerformanceMonitor = () => {
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [cpuHistory, setCpuHistory] = useState<number[]>([]);
  const [ramHistory, setRamHistory] = useState<number[]>([]);
  
  const [currentStats, setCurrentStats] = useState({
    cpu: { usage: 45, frequency: 3.8, cores: [42, 45, 38, 51, 33, 48, 40, 44] },
    ram: { usage: 67, speed: 3200, channels: 2 },
    processes: [
      { name: 'Chrome.exe', cpu: 15.2, memory: 2.1, pid: 1234 },
      { name: 'Discord.exe', cpu: 8.5, memory: 1.3, pid: 5678 },
      { name: 'VS Code.exe', cpu: 12.1, memory: 0.8, pid: 9012 },
      { name: 'System', cpu: 2.3, memory: 0.5, pid: 4 },
      { name: 'Steam.exe', cpu: 4.1, memory: 1.9, pid: 3456 }
    ]
  });

  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      const newCpuUsage = Math.floor(Math.random() * 30) + 20;
      const newRamUsage = Math.floor(Math.random() * 20) + 60;
      
      setCpuHistory(prev => [...prev.slice(-29), newCpuUsage]);
      setRamHistory(prev => [...prev.slice(-29), newRamUsage]);
      
      setCurrentStats(prev => ({
        ...prev,
        cpu: {
          ...prev.cpu,
          usage: newCpuUsage,
          frequency: Number((3.6 + Math.random() * 0.4).toFixed(1)),
          cores: prev.cpu.cores.map(() => Math.floor(Math.random() * 40) + 20)
        },
        ram: { ...prev.ram, usage: newRamUsage },
        processes: prev.processes.map(proc => ({
          ...proc,
          cpu: Number((proc.cpu + (Math.random() - 0.5) * 2).toFixed(1)),
          memory: Number((proc.memory + (Math.random() - 0.5) * 0.2).toFixed(1))
        }))
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [isMonitoring]);

  const resetMonitoring = () => {
    setCpuHistory([]);
    setRamHistory([]);
  };

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <Card className="bg-card shadow-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Performance Monitoring
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant={isMonitoring ? "destructive" : "default"}
                size="sm"
                onClick={() => setIsMonitoring(!isMonitoring)}
              >
                {isMonitoring ? (
                  <>
                    <Square className="h-4 w-4 mr-2" />
                    Stop
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Start
                  </>
                )}
              </Button>
              <Button variant="outline" size="sm" onClick={resetMonitoring}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CPU Performance */}
        <Card className="bg-card shadow-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-cpu" />
              CPU Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Overall Usage</span>
              <Badge variant="secondary">{currentStats.cpu.usage}%</Badge>
            </div>
            <Progress value={currentStats.cpu.usage} className="h-2" />
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Frequency</span>
              <Badge variant="outline">{currentStats.cpu.frequency} GHz</Badge>
            </div>

            <div className="space-y-2">
              <span className="text-sm font-medium">Per-Core Usage</span>
              <div className="grid grid-cols-4 gap-2">
                {currentStats.cpu.cores.map((usage, index) => (
                  <div key={index} className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">
                      Core {index + 1}
                    </div>
                    <Progress value={usage} className="h-1" />
                    <div className="text-xs mt-1">{usage}%</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CPU History Graph Placeholder */}
            <div className="h-32 bg-muted/20 rounded-lg flex items-center justify-center border border-border">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">CPU Usage History</p>
                <p className="text-xs">Real-time graph would appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Memory Performance */}
        <Card className="bg-card shadow-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MemoryStick className="h-5 w-5 text-ram" />
              Memory Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Memory Usage</span>
              <Badge variant="secondary">{currentStats.ram.usage}%</Badge>
            </div>
            <Progress value={currentStats.ram.usage} className="h-2" />
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Memory Speed</span>
              <Badge variant="outline">{currentStats.ram.speed} MHz</Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Channels</span>
              <Badge variant="outline">Dual Channel</Badge>
            </div>

            {/* Memory History Graph Placeholder */}
            <div className="h-32 bg-muted/20 rounded-lg flex items-center justify-center border border-border">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Memory Usage History</p>
                <p className="text-xs">Real-time graph would appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Processes */}
      <Card className="bg-card shadow-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gauge className="h-5 w-5 text-primary" />
            Top Processes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {currentStats.processes.map((process, index) => (
              <div key={process.pid} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="w-8 text-xs">
                    {index + 1}
                  </Badge>
                  <div>
                    <p className="font-medium">{process.name}</p>
                    <p className="text-xs text-muted-foreground">PID: {process.pid}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="text-center">
                    <p className="text-muted-foreground">CPU</p>
                    <p className="font-medium text-cpu">{process.cpu}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Memory</p>
                    <p className="font-medium text-ram">{process.memory} GB</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};