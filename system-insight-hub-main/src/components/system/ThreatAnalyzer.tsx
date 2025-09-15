import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  Cpu, 
  Database, 
  Network, 
  FileSearch,
  AlertTriangle,
  CheckCircle,
  Eye,
  Activity,
  Zap
} from 'lucide-react';

interface AnalysisResult {
  component: string;
  status: 'safe' | 'suspicious' | 'threat';
  confidence: number;
  details: string;
  icon: any;
}

export const ThreatAnalyzer = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [results, setResults] = useState<AnalysisResult[]>([]);

  const analysisComponents = [
    { name: 'System Processes', icon: Cpu, risk: 0.1 },
    { name: 'Network Connections', icon: Network, risk: 0.3 },
    { name: 'Registry Entries', icon: Database, risk: 0.2 },
    { name: 'File System', icon: FileSearch, risk: 0.15 },
    { name: 'Memory Analysis', icon: Brain, risk: 0.25 },
    { name: 'Behavior Patterns', icon: Eye, risk: 0.4 }
  ];

  const startAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    setResults([]);

    for (let i = 0; i < analysisComponents.length; i++) {
      const component = analysisComponents[i];
      
      // Simulate analysis time
      for (let j = 0; j <= 100; j += 10) {
        await new Promise(resolve => setTimeout(resolve, 50));
        setAnalysisProgress((i * 100 + j) / analysisComponents.length);
      }

      // Generate analysis result
      const randomValue = Math.random();
      let status: 'safe' | 'suspicious' | 'threat';
      let confidence: number;
      let details: string;

      if (randomValue < component.risk) {
        status = 'threat';
        confidence = 85 + Math.random() * 15;
        details = `Potential threat detected in ${component.name.toLowerCase()}`;
      } else if (randomValue < component.risk + 0.1) {
        status = 'suspicious';
        confidence = 60 + Math.random() * 25;
        details = `Suspicious activity in ${component.name.toLowerCase()}`;
      } else {
        status = 'safe';
        confidence = 90 + Math.random() * 10;
        details = `${component.name} appears clean`;
      }

      const result: AnalysisResult = {
        component: component.name,
        status,
        confidence: Math.round(confidence),
        details,
        icon: component.icon
      };

      setResults(prev => [...prev, result]);
    }

    setIsAnalyzing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'threat': return 'text-live-critical';
      case 'suspicious': return 'text-live-warning';
      case 'safe': return 'text-live-pulse';
      default: return 'text-security-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'threat': return <AlertTriangle className="w-4 h-4 text-live-critical" />;
      case 'suspicious': return <AlertTriangle className="w-4 h-4 text-live-warning" />;
      case 'safe': return <CheckCircle className="w-4 h-4 text-live-pulse" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const threatCount = results.filter(r => r.status === 'threat').length;
  const suspiciousCount = results.filter(r => r.status === 'suspicious').length;

  return (
    <div className="space-y-6">
      {/* Analysis Control */}
      <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
        <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 text-security-foreground">
            <div className="p-2 bg-security-accent/20 rounded-lg">
              <Brain className="w-5 h-5 text-security-accent" />
            </div>
            AI Threat Analysis Engine
            {isAnalyzing && (
              <Badge className="bg-live-pulse text-black animate-live-pulse ml-auto">
                ANALYZING
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="relative space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-security-foreground">
                Advanced behavioral analysis using machine learning
              </p>
              <p className="text-sm text-security-muted">
                Deep inspection of system components and patterns
              </p>
            </div>
            <Button
              onClick={startAnalysis}
              disabled={isAnalyzing}
              className="bg-security-accent hover:bg-security-accent/90 shadow-shadow-glow-primary"
            >
              {isAnalyzing ? (
                <>
                  <Brain className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4 mr-2" />
                  Start AI Analysis
                </>
              )}
            </Button>
          </div>

          {isAnalyzing && (
            <div className="space-y-3">
              <div className="relative">
                <Progress value={analysisProgress} className="h-3 bg-security-background border border-glass-border" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-security-accent/30 to-transparent animate-scan-line" />
              </div>
              <p className="text-center text-security-muted text-sm">
                Analyzing system components... {Math.round(analysisProgress)}%
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {results.length > 0 && (
        <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
          <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
          <CardHeader className="relative">
            <CardTitle className="flex items-center gap-2 text-security-foreground">
              <Zap className="w-5 h-5 text-security-accent" />
              Analysis Results
              <div className="flex gap-2 ml-auto">
                {threatCount > 0 && (
                  <Badge className="bg-live-critical text-white">
                    {threatCount} Threats
                  </Badge>
                )}
                {suspiciousCount > 0 && (
                  <Badge className="bg-live-warning text-black">
                    {suspiciousCount} Suspicious
                  </Badge>
                )}
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="space-y-3">
              {results.map((result, index) => {
                const IconComponent = result.icon;
                return (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-4 bg-glass-bg rounded-lg border border-glass-border hover:border-security-accent/50 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-security-accent/20 rounded-lg">
                        <IconComponent className="w-4 h-4 text-security-accent" />
                      </div>
                      <div>
                        <p className="font-medium text-security-foreground">{result.component}</p>
                        <p className="text-sm text-security-muted">{result.details}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className={`text-sm font-medium ${getStatusColor(result.status)}`}>
                          {result.status.toUpperCase()}
                        </div>
                        <div className="text-xs text-security-muted">
                          {result.confidence}% confidence
                        </div>
                      </div>
                      {getStatusIcon(result.status)}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Summary Stats */}
      {results.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
            <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
            <CardContent className="relative p-4 text-center">
              <div className="text-2xl font-bold text-live-critical mb-1">{threatCount}</div>
              <div className="text-sm text-security-muted">Threats Found</div>
            </CardContent>
          </Card>
          
          <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
            <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
            <CardContent className="relative p-4 text-center">
              <div className="text-2xl font-bold text-live-warning mb-1">{suspiciousCount}</div>
              <div className="text-sm text-security-muted">Suspicious Items</div>
            </CardContent>
          </Card>
          
          <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
            <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
            <CardContent className="relative p-4 text-center">
              <div className="text-2xl font-bold text-live-pulse mb-1">
                {results.filter(r => r.status === 'safe').length}
              </div>
              <div className="text-sm text-security-muted">Clean Components</div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};