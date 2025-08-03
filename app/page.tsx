"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Camera,
  MapPin,
  Heart,
  Shield,
  Music,
  Battery,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Wifi,
  WifiOff,
  Thermometer,
  Activity,
  Baby,
  Eye,
  Volume2,
  Play,
  Pause,
  RefreshCw,
} from "lucide-react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface CareBotData {
  audioVisual: {
    babyCryDetected: boolean
    cryType?: string
    dangerousObjectDetected: boolean
    objectType?: string
    videoSnapshot?: string
  }
  movement: {
    babyLocation: { x: number; y: number }
    babyPosture: string
    neckOrientation: number
    robotLocation: string
  }
  vitals: {
    heartRate: number
    respiratoryRate: number
    bodyTemperature: number
    emotionScore: string
  }
  geoFencing: {
    babyOutsideSafeZone: boolean
    alertTriggered: boolean
    alertType?: string
    lastAlertTime?: string
  }
  entertainment: {
    lullabyPlaying: boolean
    lullabyName?: string
    videoDistractorPlaying: boolean
    screenMessage?: string
  }
  deviceStatus: {
    batteryLevel: number
    piTemperature: number
    networkStatus: string
    uptime: string
  }
  logs: {
    cryLog: Array<{ timestamp: string; type: string }>
    movementTimeline: Array<{ timestamp: string; location: string }>
    vitalsHistory: Array<{ timestamp: string; heartRate: number; respiratoryRate: number }>
    alertHistory: Array<{ timestamp: string; type: string; description: string }>
  }
}

export default function CareBotDashboard() {
  const [data, setData] = useState<CareBotData | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await fetch("https://1ylh6scw41.execute-api.us-east-1.amazonaws.com/default/dummyfunction")
      const result = await response.json()

      // Mock data structure - replace with actual API response mapping
      const mockData: CareBotData = {
        audioVisual: {
          babyCryDetected: Math.random() > 0.7,
          cryType: ["Hungry", "Discomfort", "Sleepy", "Pain"][Math.floor(Math.random() * 4)],
          dangerousObjectDetected: Math.random() > 0.9,
          objectType: "Sharp object",
        },
        movement: {
          babyLocation: { x: Math.floor(Math.random() * 100), y: Math.floor(Math.random() * 100) },
          babyPosture: ["Sleeping", "Sitting", "Face Down", "Not Detected"][Math.floor(Math.random() * 4)],
          neckOrientation: Math.floor(Math.random() * 360),
          robotLocation: ["Following baby", "Docked", "Idle"][Math.floor(Math.random() * 3)],
        },
        vitals: {
          heartRate: 120 + Math.floor(Math.random() * 40),
          respiratoryRate: 30 + Math.floor(Math.random() * 20),
          bodyTemperature: 36.5 + Math.random() * 2,
          emotionScore: ["Calm", "Distressed", "Happy"][Math.floor(Math.random() * 3)],
        },
        geoFencing: {
          babyOutsideSafeZone: Math.random() > 0.8,
          alertTriggered: Math.random() > 0.7,
          alertType: "Cry alert",
          lastAlertTime: new Date(Date.now() - Math.random() * 3600000).toISOString(),
        },
        entertainment: {
          lullabyPlaying: Math.random() > 0.5,
          lullabyName: "Twinkle Twinkle Little Star",
          videoDistractorPlaying: Math.random() > 0.6,
          screenMessage: "Sweet dreams, little one!",
        },
        deviceStatus: {
          batteryLevel: 60 + Math.floor(Math.random() * 40),
          piTemperature: 45 + Math.random() * 15,
          networkStatus: Math.random() > 0.1 ? "Online" : "Offline",
          uptime: "2d 14h 32m",
        },
        logs: {
          cryLog: [
            { timestamp: "2024-01-15 14:30:00", type: "Hungry" },
            { timestamp: "2024-01-15 12:15:00", type: "Sleepy" },
            { timestamp: "2024-01-15 10:45:00", type: "Discomfort" },
          ],
          movementTimeline: [
            { timestamp: "2024-01-15 14:35:00", location: "Crib" },
            { timestamp: "2024-01-15 14:20:00", location: "Play area" },
          ],
          vitalsHistory: [
            { timestamp: "2024-01-15 14:30:00", heartRate: 125, respiratoryRate: 32 },
            { timestamp: "2024-01-15 14:25:00", heartRate: 128, respiratoryRate: 30 },
            { timestamp: "2024-01-15 14:20:00", heartRate: 122, respiratoryRate: 31 },
            { timestamp: "2024-01-15 14:15:00", heartRate: 126, respiratoryRate: 29 },
            { timestamp: "2024-01-15 14:10:00", heartRate: 124, respiratoryRate: 33 },
            { timestamp: "2024-01-15 14:05:00", heartRate: 127, respiratoryRate: 28 },
            { timestamp: "2024-01-15 14:00:00", heartRate: 123, respiratoryRate: 32 },
            { timestamp: "2024-01-15 13:55:00", heartRate: 129, respiratoryRate: 30 },
            { timestamp: "2024-01-15 13:50:00", heartRate: 121, respiratoryRate: 31 },
            { timestamp: "2024-01-15 13:45:00", heartRate: 125, respiratoryRate: 29 },
            { timestamp: "2024-01-15 13:40:00", heartRate: 128, respiratoryRate: 33 },
            { timestamp: "2024-01-15 13:35:00", heartRate: 126, respiratoryRate: 28 },
          ],
          alertHistory: [
            { timestamp: "2024-01-15 14:30:00", type: "Cry Alert", description: "Baby crying detected - Hungry" },
            { timestamp: "2024-01-15 12:15:00", type: "Sleep Alert", description: "Baby fell asleep" },
          ],
        },
      }

      setData(mockData)
      setLastUpdated(new Date())
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 30000) // Update every 30 seconds
    return () => clearInterval(interval)
  }, [])

  if (loading && !data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading CareBot Dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Baby className="h-8 w-8 text-blue-500" />
              CareBot Dashboard
            </h1>
            <p className="text-muted-foreground">Last updated: {lastUpdated.toLocaleTimeString()}</p>
          </div>
          <Button onClick={fetchData} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {data && (
          <>
            {/* Audio/Visual Input */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5" />
                  Audio/Visual Input
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2">
                    <Volume2 className="h-4 w-4" />
                    <span>Baby Cry:</span>
                    <Badge variant={data.audioVisual.babyCryDetected ? "destructive" : "secondary"}>
                      {data.audioVisual.babyCryDetected ? "Detected" : "Not Detected"}
                    </Badge>
                  </div>
                  {data.audioVisual.babyCryDetected && data.audioVisual.cryType && (
                    <div className="flex items-center gap-2">
                      <span>Cry Type:</span>
                      <Badge variant="outline">{data.audioVisual.cryType}</Badge>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Dangerous Object:</span>
                    <Badge variant={data.audioVisual.dangerousObjectDetected ? "destructive" : "secondary"}>
                      {data.audioVisual.dangerousObjectDetected ? "Detected" : "Safe"}
                    </Badge>
                  </div>
                  {data.audioVisual.dangerousObjectDetected && data.audioVisual.objectType && (
                    <div className="flex items-center gap-2">
                      <span>Object Type:</span>
                      <Badge variant="destructive">{data.audioVisual.objectType}</Badge>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Movement & Positioning */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Movement & Positioning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Baby Location</p>
                    <p className="font-medium">
                      X: {data.movement.babyLocation.x}, Y: {data.movement.babyLocation.y}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Baby Posture</p>
                    <Badge variant={data.movement.babyPosture === "Face Down" ? "destructive" : "secondary"}>
                      {data.movement.babyPosture}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Neck Orientation</p>
                    <p className="font-medium">{data.movement.neckOrientation}°</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Robot Status</p>
                    <Badge variant="outline">{data.movement.robotLocation}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Baby's Vitals */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Baby's Vitals
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Current Vitals Display */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-red-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Heart Rate</p>
                      <p className="font-medium">{data.vitals.heartRate} BPM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-blue-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Respiratory Rate</p>
                      <p className="font-medium">{data.vitals.respiratoryRate} RPM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="h-4 w-4 text-orange-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Temperature</p>
                      <p className="font-medium">{data.vitals.bodyTemperature.toFixed(1)}°C</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Emotion</p>
                    <Badge
                      variant={
                        data.vitals.emotionScore === "Distressed"
                          ? "destructive"
                          : data.vitals.emotionScore === "Happy"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {data.vitals.emotionScore}
                    </Badge>
                  </div>
                </div>

                {/* Vitals Charts */}
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-3">Heart Rate Trend (Last 24 Hours)</h4>
                    <ChartContainer
                      config={{
                        heartRate: {
                          label: "Heart Rate (BPM)",
                          color: "hsl(var(--chart-1))",
                        },
                      }}
                      className="h-[200px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data.logs.vitalsHistory}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis
                            dataKey="timestamp"
                            tickFormatter={(value) =>
                              new Date(value).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                            }
                          />
                          <YAxis domain={["dataMin - 10", "dataMax + 10"]} />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Line
                            type="monotone"
                            dataKey="heartRate"
                            stroke="var(--color-heartRate)"
                            strokeWidth={2}
                            dot={{ fill: "var(--color-heartRate)", strokeWidth: 2, r: 4 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Respiratory Rate Trend (Last 24 Hours)</h4>
                    <ChartContainer
                      config={{
                        respiratoryRate: {
                          label: "Respiratory Rate (RPM)",
                          color: "hsl(var(--chart-2))",
                        },
                      }}
                      className="h-[200px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data.logs.vitalsHistory}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis
                            dataKey="timestamp"
                            tickFormatter={(value) =>
                              new Date(value).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                            }
                          />
                          <YAxis domain={["dataMin - 5", "dataMax + 5"]} />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Line
                            type="monotone"
                            dataKey="respiratoryRate"
                            stroke="var(--color-respiratoryRate)"
                            strokeWidth={2}
                            dot={{ fill: "var(--color-respiratoryRate)", strokeWidth: 2, r: 4 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Combined Vitals Overview</h4>
                    <ChartContainer
                      config={{
                        heartRate: {
                          label: "Heart Rate (BPM)",
                          color: "hsl(var(--chart-1))",
                        },
                        respiratoryRate: {
                          label: "Respiratory Rate (RPM)",
                          color: "hsl(var(--chart-2))",
                        },
                      }}
                      className="h-[250px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data.logs.vitalsHistory}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis
                            dataKey="timestamp"
                            tickFormatter={(value) =>
                              new Date(value).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                            }
                          />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Line
                            type="monotone"
                            dataKey="heartRate"
                            stroke="var(--color-heartRate)"
                            strokeWidth={2}
                            name="Heart Rate"
                          />
                          <Line
                            type="monotone"
                            dataKey="respiratoryRate"
                            stroke="var(--color-respiratoryRate)"
                            strokeWidth={2}
                            name="Respiratory Rate"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Geo-Fencing & Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Geo-Fencing & Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    {data.geoFencing.babyOutsideSafeZone ? (
                      <XCircle className="h-4 w-4 text-red-500" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                    <span>Safe Zone:</span>
                    <Badge variant={data.geoFencing.babyOutsideSafeZone ? "destructive" : "default"}>
                      {data.geoFencing.babyOutsideSafeZone ? "Outside" : "Inside"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Alert Status:</span>
                    <Badge variant={data.geoFencing.alertTriggered ? "destructive" : "secondary"}>
                      {data.geoFencing.alertTriggered ? "Active" : "None"}
                    </Badge>
                  </div>
                  {data.geoFencing.lastAlertTime && (
                    <div>
                      <p className="text-sm text-muted-foreground">Last Alert</p>
                      <p className="font-medium text-sm">
                        {new Date(data.geoFencing.lastAlertTime).toLocaleTimeString()}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Entertainment/Interaction */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Music className="h-5 w-5" />
                  Entertainment/Interaction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    {data.entertainment.lullabyPlaying ? (
                      <Play className="h-4 w-4 text-green-500" />
                    ) : (
                      <Pause className="h-4 w-4 text-gray-500" />
                    )}
                    <span>Lullaby:</span>
                    <Badge variant={data.entertainment.lullabyPlaying ? "default" : "secondary"}>
                      {data.entertainment.lullabyPlaying ? "Playing" : "Stopped"}
                    </Badge>
                    {data.entertainment.lullabyPlaying && data.entertainment.lullabyName && (
                      <span className="text-sm text-muted-foreground">({data.entertainment.lullabyName})</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    <span>Video Distractor:</span>
                    <Badge variant={data.entertainment.videoDistractorPlaying ? "default" : "secondary"}>
                      {data.entertainment.videoDistractorPlaying ? "Playing" : "Stopped"}
                    </Badge>
                  </div>
                  {data.entertainment.screenMessage && (
                    <div className="col-span-full">
                      <p className="text-sm text-muted-foreground">Screen Message</p>
                      <p className="font-medium italic">"{data.entertainment.screenMessage}"</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Device Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Battery className="h-5 w-5" />
                  Device Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Battery Level</p>
                    <div className="flex items-center gap-2">
                      <Progress value={data.deviceStatus.batteryLevel} className="flex-1" />
                      <span className="text-sm font-medium">{data.deviceStatus.batteryLevel}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pi Temperature</p>
                    <p className="font-medium">{data.deviceStatus.piTemperature.toFixed(1)}°C</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {data.deviceStatus.networkStatus === "Online" ? (
                      <Wifi className="h-4 w-4 text-green-500" />
                    ) : (
                      <WifiOff className="h-4 w-4 text-red-500" />
                    )}
                    <span>Network:</span>
                    <Badge variant={data.deviceStatus.networkStatus === "Online" ? "default" : "destructive"}>
                      {data.deviceStatus.networkStatus}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Uptime</p>
                    <p className="font-medium">{data.deviceStatus.uptime}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Logs & History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Logs & History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Recent Cry Log</h4>
                    <div className="space-y-2">
                      {data.logs.cryLog.slice(0, 3).map((log, index) => (
                        <div key={index} className="flex justify-between items-center text-sm">
                          <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                          <Badge variant="outline">{log.type}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Recent Alerts</h4>
                    <div className="space-y-2">
                      {data.logs.alertHistory.slice(0, 3).map((alert, index) => (
                        <div key={index} className="text-sm">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">{alert.type}</span>
                            <span className="text-muted-foreground">
                              {new Date(alert.timestamp).toLocaleTimeString()}
                            </span>
                          </div>
                          <p className="text-muted-foreground">{alert.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
