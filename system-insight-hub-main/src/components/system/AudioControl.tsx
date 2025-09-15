import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { 
  Volume2,
  VolumeX,
  Headphones,
  Mic,
  Speaker,
  Settings,
  BarChart3,
  Music,
  Radio
} from 'lucide-react';

export const AudioControl = () => {
  const [audioDevices, setAudioDevices] = useState({
    output: [
      { name: 'Speakers (Realtek High Definition Audio)', type: 'speakers', active: true, volume: 75 },
      { name: 'Headphones (USB Audio Device)', type: 'headphones', active: false, volume: 60 },
      { name: 'HDMI Audio (NVIDIA GPU)', type: 'hdmi', active: false, volume: 50 }
    ],
    input: [
      { name: 'Microphone (Blue Yeti)', type: 'microphone', active: true, level: 65 },
      { name: 'Webcam Microphone', type: 'webcam', active: false, level: 40 },
      { name: 'Line In (Realtek)', type: 'line', active: false, level: 30 }
    ]
  });

  const [audioSettings, setAudioSettings] = useState({
    masterVolume: 75,
    isMuted: false,
    enhancementEnabled: true,
    surroundSound: false,
    bassBoost: 30,
    trebleBoost: 20,
    soundEffects: true
  });

  const [audioStats, setAudioStats] = useState({
    sampleRate: '48000 Hz',
    bitDepth: '24-bit',
    channels: 'Stereo',
    latency: '12ms',
    quality: 'Studio Quality'
  });

  const toggleMute = () => {
    setAudioSettings(prev => ({ ...prev, isMuted: !prev.isMuted }));
  };

  const setMasterVolume = (value: number[]) => {
    setAudioSettings(prev => ({ ...prev, masterVolume: value[0] }));
  };

  const setBassBoost = (value: number[]) => {
    setAudioSettings(prev => ({ ...prev, bassBoost: value[0] }));
  };

  const setTrebleBoost = (value: number[]) => {
    setAudioSettings(prev => ({ ...prev, trebleBoost: value[0] }));
  };

  const switchOutputDevice = (deviceName: string) => {
    setAudioDevices(prev => ({
      ...prev,
      output: prev.output.map(device => ({
        ...device,
        active: device.name === deviceName
      }))
    }));
  };

  const switchInputDevice = (deviceName: string) => {
    setAudioDevices(prev => ({
      ...prev,
      input: prev.input.map(device => ({
        ...device,
        active: device.name === deviceName
      }))
    }));
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'speakers': return <Speaker className="h-4 w-4" />;
      case 'headphones': return <Headphones className="h-4 w-4" />;
      case 'microphone': return <Mic className="h-4 w-4" />;
      default: return <Volume2 className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Master Audio Control */}
      <Card className="bg-card shadow-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Volume2 className="h-5 w-5 text-primary" />
            Master Audio Control
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Button
              variant={audioSettings.isMuted ? "destructive" : "outline"}
              size="sm"
              onClick={toggleMute}
            >
              {audioSettings.isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Master Volume</span>
                <span className="text-sm text-muted-foreground">
                  {audioSettings.isMuted ? 'Muted' : `${audioSettings.masterVolume}%`}
                </span>
              </div>
              <Slider
                value={[audioSettings.masterVolume]}
                onValueChange={setMasterVolume}
                max={100}
                step={1}
                className="w-full"
                disabled={audioSettings.isMuted}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-muted/20 rounded-lg">
              <Music className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-sm text-muted-foreground">Sample Rate</p>
              <p className="font-medium">{audioStats.sampleRate}</p>
            </div>
            <div className="text-center p-3 bg-muted/20 rounded-lg">
              <Radio className="h-6 w-6 mx-auto mb-2 text-accent" />
              <p className="text-sm text-muted-foreground">Bit Depth</p>
              <p className="font-medium">{audioStats.bitDepth}</p>
            </div>
            <div className="text-center p-3 bg-muted/20 rounded-lg">
              <Speaker className="h-6 w-6 mx-auto mb-2 text-warning" />
              <p className="text-sm text-muted-foreground">Channels</p>
              <p className="font-medium">{audioStats.channels}</p>
            </div>
            <div className="text-center p-3 bg-muted/20 rounded-lg">
              <Settings className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Latency</p>
              <p className="font-medium">{audioStats.latency}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Output Devices */}
        <Card className="bg-card shadow-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Speaker className="h-5 w-5 text-accent" />
              Output Devices
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {audioDevices.output.map((device, index) => (
              <div key={index} className="space-y-3 p-3 bg-muted/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getDeviceIcon(device.type)}
                    <span className="font-medium text-sm">{device.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {device.active && <Badge variant="secondary">Active</Badge>}
                    <Button
                      variant={device.active ? "default" : "outline"}
                      size="sm"
                      onClick={() => switchOutputDevice(device.name)}
                    >
                      {device.active ? 'Active' : 'Switch'}
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground w-16">Volume:</span>
                  <Progress value={device.volume} className="flex-1 h-2" />
                  <span className="text-xs w-8">{device.volume}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Input Devices */}
        <Card className="bg-card shadow-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="h-5 w-5 text-primary" />
              Input Devices
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {audioDevices.input.map((device, index) => (
              <div key={index} className="space-y-3 p-3 bg-muted/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getDeviceIcon(device.type)}
                    <span className="font-medium text-sm">{device.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {device.active && <Badge variant="secondary">Active</Badge>}
                    <Button
                      variant={device.active ? "default" : "outline"}
                      size="sm"
                      onClick={() => switchInputDevice(device.name)}
                    >
                      {device.active ? 'Active' : 'Switch'}
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground w-16">Level:</span>
                  <Progress value={device.level} className="flex-1 h-2" />
                  <span className="text-xs w-8">{device.level}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Audio Enhancement */}
      <Card className="bg-card shadow-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-warning" />
            Audio Enhancement & Equalizer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Bass Boost</span>
                <span className="text-sm text-muted-foreground">{audioSettings.bassBoost}%</span>
              </div>
              <Slider
                value={[audioSettings.bassBoost]}
                onValueChange={setBassBoost}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Treble Boost</span>
                <span className="text-sm text-muted-foreground">{audioSettings.trebleBoost}%</span>
              </div>
              <Slider
                value={[audioSettings.trebleBoost]}
                onValueChange={setTrebleBoost}
                max={100}
                step={1}
                className="w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant={audioSettings.enhancementEnabled ? "default" : "outline"}
              onClick={() => setAudioSettings(prev => ({ ...prev, enhancementEnabled: !prev.enhancementEnabled }))}
            >
              Audio Enhancement
            </Button>
            <Button
              variant={audioSettings.surroundSound ? "default" : "outline"}
              onClick={() => setAudioSettings(prev => ({ ...prev, surroundSound: !prev.surroundSound }))}
            >
              Surround Sound
            </Button>
            <Button
              variant={audioSettings.soundEffects ? "default" : "outline"}
              onClick={() => setAudioSettings(prev => ({ ...prev, soundEffects: !prev.soundEffects }))}
            >
              Sound Effects
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};