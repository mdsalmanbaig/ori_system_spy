import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { 
  Activity,
  Cpu,
  MemoryStick,
  Gauge,
  TrendingUp,
  Play,
  Square,
  RotateCcw,
  Zap,
  Settings,
  Monitor,
  AlertTriangle,
  Target,
  BarChart3,
  Maximize,
  Minimize
} from 'lucide-react';

export const PerformanceMonitor = () => {
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [cpuHistory, setCpuHistory] = useState<number[]>([]);
  const [ramHistory, setRamHistory] = useState<number[]>([]);
  const [gpuHistory, setGpuHistory] = useState<number[]>([]);
  
  const [currentStats, setCurrentStats] = useState({
    cpu: { 
      usage: 45, 
      frequency: 3.8, 
      cores: [42, 45, 38, 51, 33, 48, 40, 44, 39, 46, 41, 43],
      temperature: 72,
      voltage: 1.25,
      power: 65
    },
    gpu: {
      usage: 32,
      frequency: 2100,
      memoryUsage: 8.2,
      memoryTotal: 12,
      temperature: 68,
      power: 180
    },
    ram: { 
      usage: 67, 
      speed: 3200, 
      channels: 2,
      total: 32,
      used: 21.4,
      cached: 4.2,
      available: 6.4
    },
    processes: [
      { name: 'Chrome.exe', cpu: 15.2, memory: 2.1, gpu: 5.2, pid: 1234, priority: 'Normal' },
      { name: 'Discord.exe', cpu: 8.5, memory: 1.3, gpu: 0.1, pid: 5678, priority: 'Normal' },
      { name: 'VS Code.exe', cpu: 12.1, memory: 0.8, gpu: 0.3, pid: 9012, priority: 'High' },
      { name: 'Steam.exe', cpu: 4.1, memory: 1.9, gpu: 0.2, pid: 3456, priority: 'Normal' },
      { name: 'System', cpu: 2.3, memory: 0.5, gpu: 0.0, pid: 4, priority: 'System' },
      { name: 'Windows Security', cpu: 1.8, memory: 0.3, gpu: 0.0, pid: 2847, priority: 'High' },
      { name: 'Spotify.exe', cpu: 3.2, memory: 0.4, gpu: 0.1, pid: 7890, priority: 'Normal' },
      { name: 'Nvidia Container', cpu: 0.9, memory: 0.2, gpu: 0.0, pid: 1847, priority: 'Normal' }
    ]
  });

  const [performanceMode, setPerformanceMode] = useState('balanced');
  const [powerPlan, setPowerPlan] = useState('balanced');
  const [overclockSettings, setOverclockSettings] = useState({
    cpuMultiplier: 38,
    gpuCoreClock: 0,
    gpuMemoryClock: 0,
    fanCurve: 50
  });

  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      const newCpuUsage = Math.floor(Math.random() * 30) + 20;
      const newRamUsage = Math.floor(Math.random() * 20) + 60;
      const newGpuUsage = Math.floor(Math.random() * 25) + 15;
      
      setCpuHistory(prev => [...prev.slice(-59), newCpuUsage]);
      setRamHistory(prev => [...prev.slice(-59), newRamUsage]);
      setGpuHistory(prev => [...prev.slice(-59), newGpuUsage]);
      
      setCurrentStats(prev => ({
        ...prev,
        cpu: {
          ...prev.cpu,
          usage: newCpuUsage,
          frequency: Number((3.6 + Math.random() * 0.4).toFixed(1)),
          cores: prev.cpu.cores.map(() => Math.floor(Math.random() * 40) + 20),
          temperature: Math.floor(Math.random() * 15) + 65,
          power: Math.floor(Math.random() * 20) + 55
        },
        gpu: {
          ...prev.gpu,
          usage: newGpuUsage,
          frequency: Math.floor(Math.random() * 200) + 2000,
          memoryUsage: Number((Math.random() * 4 + 6).toFixed(1)),
          temperature: Math.floor(Math.random() * 10) + 60,
          power: Math.floor(Math.random() * 50) + 160
        },
        ram: { ...prev.ram, usage: newRamUsage, used: Number((newRamUsage * 0.32).toFixed(1)) },
        processes: prev.processes.map(proc => ({
          ...proc,
          cpu: Math.max(0, Number((proc.cpu + (Math.random() - 0.5) * 2).toFixed(1))),
          memory: Math.max(0.1, Number((proc.memory + (Math.random() - 0.5) * 0.2).toFixed(1))),
          gpu: Math.max(0, Number((proc.gpu + (Math.random() - 0.5) * 1).toFixed(1)))
        }))
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [isMonitoring]);

  const resetMonitoring = () => {
    setCpuHistory([]);
    setRamHistory([]);
    setGpuHistory([]);
  };

  const setPerformancePlan = (plan: string) => {
    setPerformanceMode(plan);
    setPowerPlan(plan);
    console.log(`Performance plan set to: ${plan}`);
  };

  const killProcess = (pid: number) => {
    console.log(`Killing process with PID: ${pid}`);
    setCurrentStats(prev => ({
      ...prev,
      processes: prev.processes.filter(p => p.pid !== pid)
    }));
  };

  const changePriority = (pid: number, priority: string) => {
    console.log(`Changing process ${pid} priority to ${priority}`);
    setCurrentStats(prev => ({
      ...prev,
      processes: prev.processes.map(p => 
        p.pid === pid ? { ...p, priority } : p
      )
    }));
  };

  const applyOverclock = () => {
    console.log('Applying overclock settings:', overclockSettings);
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Control Panel */}
      <Card className="bg-gradient-tech shadow-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Advanced Performance Monitoring
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <Target className="h-3 w-3" />
                Mode: {performanceMode}
              </Badge>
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
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant={performanceMode === 'power-saver' ? "default" : "outline"}
                size="sm"
                onClick={() => setPerformancePlan('power-saver')}
              >
                <Minimize className="h-4 w-4 mr-2" />
                Power Saver
              </Button>
              <Button
                variant={performanceMode === 'balanced' ? "default" : "outline"}
                size="sm"
                onClick={() => setPerformancePlan('balanced')}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Balanced
              </Button>
              <Button
                variant={performanceMode === 'performance' ? "default" : "outline"}
                size="sm"
                onClick={() => setPerformancePlan('performance')}
              >
                <Maximize className="h-4 w-4 mr-2" />
                High Performance
              </Button>
            </div>
            <Badge variant="secondary" className="text-sm px-3 py-1">
              Total Processes: {currentStats.processes.length}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="processes">Process Manager</TabsTrigger>
          <TabsTrigger value="hardware">Hardware Control</TabsTrigger>
          <TabsTrigger value="overclock">Overclocking</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* CPU Performance */}
            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-cpu" />
                  CPU Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cpu mb-2">
                    {currentStats.cpu.usage}%
                  </div>
                  <Progress value={currentStats.cpu.usage} className="h-3 mb-4" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">Frequency</p>
                    <p className="font-bold">{currentStats.cpu.frequency} GHz</p>
                  </div>
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">Temperature</p>
                    <p className="font-bold">{currentStats.cpu.temperature}°C</p>
                  </div>
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">Power</p>
                    <p className="font-bold">{currentStats.cpu.power}W</p>
                  </div>
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">Voltage</p>
                    <p className="font-bold">{currentStats.cpu.voltage}V</p>
                  </div>
                </div>

                {/* Per-Core Usage */}
                <div className="space-y-2">
                  <span className="text-sm font-medium">Per-Core Usage</span>
                  <div className="grid grid-cols-3 gap-2">
                    {currentStats.cpu.cores.map((usage, index) => (
                      <div key={index} className="text-center">
                        <div className="text-xs text-muted-foreground mb-1">
                          Core {index + 1}
                        </div>
                        <Progress value={usage} className="h-1 mb-1" />
                        <div className="text-xs">{usage}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* GPU Performance */}
            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="h-5 w-5 text-gpu" />
                  GPU Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gpu mb-2">
                    {currentStats.gpu.usage}%
                  </div>
                  <Progress value={currentStats.gpu.usage} className="h-3 mb-4" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">Core Clock</p>
                    <p className="font-bold">{currentStats.gpu.frequency} MHz</p>
                  </div>
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">Temperature</p>
                    <p className="font-bold">{currentStats.gpu.temperature}°C</p>
                  </div>
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">Power</p>
                    <p className="font-bold">{currentStats.gpu.power}W</p>
                  </div>
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">VRAM</p>
                    <p className="font-bold">{currentStats.gpu.memoryUsage}GB</p>
                  </div>
                </div>

                {/* VRAM Usage */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>VRAM Usage</span>
                    <span>{currentStats.gpu.memoryUsage}GB / {currentStats.gpu.memoryTotal}GB</span>
                  </div>
                  <Progress value={(currentStats.gpu.memoryUsage / currentStats.gpu.memoryTotal) * 100} className="h-2" />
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
                <div className="text-center">
                  <div className="text-3xl font-bold text-ram mb-2">
                    {currentStats.ram.usage}%
                  </div>
                  <Progress value={currentStats.ram.usage} className="h-3 mb-4" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">Used</p>
                    <p className="font-bold">{currentStats.ram.used}GB</p>
                  </div>
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">Available</p>
                    <p className="font-bold">{currentStats.ram.available}GB</p>
                  </div>
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">Cached</p>
                    <p className="font-bold">{currentStats.ram.cached}GB</p>
                  </div>
                  <div className="text-center p-2 bg-muted/20 rounded">
                    <p className="text-muted-foreground">Speed</p>
                    <p className="font-bold">{currentStats.ram.speed} MHz</p>
                  </div>
                </div>

                <Button size="sm" variant="outline" className="w-full">
                  <MemoryStick className="h-3 w-3 mr-2" />
                  Clear Memory Cache
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Performance History Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {['CPU', 'GPU', 'RAM'].map((component, index) => (
              <Card key={component} className="bg-card shadow-card border-border">
                <CardHeader>
                  <CardTitle className="text-sm">{component} Usage History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-32 bg-muted/20 rounded-lg flex items-center justify-center border border-border">
                    <div className="text-center text-muted-foreground">
                      <TrendingUp className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">{component} Usage Chart</p>
                      <p className="text-xs">Real-time graph visualization</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="processes" className="space-y-6">
          <Card className="bg-card shadow-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gauge className="h-5 w-5 text-primary" />
                Process Manager
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="grid grid-cols-6 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
                  <div>Process Name</div>
                  <div>CPU %</div>
                  <div>Memory</div>
                  <div>GPU %</div>
                  <div>Priority</div>
                  <div>Actions</div>
                </div>
                {currentStats.processes.map((process, index) => (
                  <div key={process.pid} className="grid grid-cols-6 gap-4 items-center p-3 bg-muted/20 rounded-lg text-sm">
                    <div>
                      <p className="font-medium">{process.name}</p>
                      <p className="text-xs text-muted-foreground">PID: {process.pid}</p>
                    </div>
                    <div className="font-medium text-cpu">{process.cpu}%</div>
                    <div className="font-medium text-ram">{process.memory} GB</div>
                    <div className="font-medium text-gpu">{process.gpu}%</div>
                    <div>
                      <Badge variant={
                        process.priority === 'System' ? 'destructive' :
                        process.priority === 'High' ? 'default' : 'secondary'
                      } className="text-xs">
                        {process.priority}
                      </Badge>
                    </div>
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline" onClick={() => changePriority(process.pid, 'High')}>
                        Priority
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => killProcess(process.pid)}>
                        End
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hardware" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-primary" />
                  Hardware Control
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Fan Curve Control</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Fan Speed</span>
                      <span>{overclockSettings.fanCurve}%</span>
                    </div>
                    <Slider
                      value={[overclockSettings.fanCurve]}
                      onValueChange={(value) => setOverclockSettings(prev => ({ ...prev, fanCurve: value[0] }))}
                      max={100}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Power Management</h4>
                  <div className="grid grid-cols-3 gap-2">
                    <Button variant="outline" size="sm">Eco Mode</Button>
                    <Button variant="outline" size="sm">Balanced</Button>
                    <Button variant="outline" size="sm">Performance</Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Thermal Management</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm">Auto</Button>
                    <Button variant="outline" size="sm">Custom</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card shadow-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  System Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-warning" />
                    <span className="font-medium">Temperature Warning</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    CPU temperature is running higher than usual. Consider checking thermal paste.
                  </p>
                </div>

                <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="h-4 w-4 text-accent" />
                    <span className="font-medium">Performance Optimized</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    System is running at optimal performance levels.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="overclock" className="space-y-6">
          <Card className="bg-card shadow-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-warning" />
                Overclocking & Tuning
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">CPU Overclocking</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>CPU Multiplier</span>
                        <span>x{overclockSettings.cpuMultiplier}</span>
                      </div>
                      <Slider
                        value={[overclockSettings.cpuMultiplier]}
                        onValueChange={(value) => setOverclockSettings(prev => ({ ...prev, cpuMultiplier: value[0] }))}
                        min={30}
                        max={45}
                        step={1}
                        className="w-full"
                      />
                    </div>
                    <Badge variant="outline" className="w-full justify-center p-2">
                      Frequency: {(overclockSettings.cpuMultiplier * 100)} MHz
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">GPU Overclocking</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Core Clock Offset</span>
                        <span>+{overclockSettings.gpuCoreClock} MHz</span>
                      </div>
                      <Slider
                        value={[overclockSettings.gpuCoreClock]}
                        onValueChange={(value) => setOverclockSettings(prev => ({ ...prev, gpuCoreClock: value[0] }))}
                        min={0}
                        max={200}
                        step={5}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Memory Clock Offset</span>
                        <span>+{overclockSettings.gpuMemoryClock} MHz</span>
                      </div>
                      <Slider
                        value={[overclockSettings.gpuMemoryClock]}
                        onValueChange={(value) => setOverclockSettings(prev => ({ ...prev, gpuMemoryClock: value[0] }))}
                        min={0}
                        max={1000}
                        step={25}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Overclocking may void warranty and increase power consumption</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setOverclockSettings({ cpuMultiplier: 38, gpuCoreClock: 0, gpuMemoryClock: 0, fanCurve: 50 })}>
                    Reset to Default
                  </Button>
                  <Button onClick={applyOverclock} className="bg-gradient-warning">
                    <Zap className="h-4 w-4 mr-2" />
                    Apply Settings
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};