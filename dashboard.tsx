"use client"

import { useEffect, useState } from "react"
import { BarChart, ScatterChartIcon as RadarChart, PieChart, LineChart } from "lucide-react"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Example code for CSV data integration
import Papa from "papaparse" // Popular CSV parsing library



// Helper function to determine sentiment label from score
function getSentimentLabel(score) {
  if (score > 0.1) return "Positive"
  if (score < -0.1) return "Negative"
  return "Neutral"
}
// Sample data - replace with your actual data
const belbinRoles = [
  {
    id: "coordinator",
    name: "Coordinator",
    description: "Mature, confident, identifies talent. Clarifies goals and delegates effectively.",
    strength: 65,
    color: "bg-blue-500",
  },
  {
    id: "shaper",
    name: "Shaper",
    description: "Dynamic, outgoing, highly strung. Challenges, pressures, finds ways around obstacles.",
    strength: 78,
    color: "bg-red-500",
  },
  {
    id: "plant",
    name: "Plant",
    description: "Creative, imaginative, free-thinking. Generates ideas and solves difficult problems.",
    strength: 45,
    color: "bg-green-500",
  },
  {
    id: "monitor-evaluator",
    name: "Monitor Evaluator",
    description: "Strategic, discerning, sees all options. Judges accurately.",
    strength: 82,
    color: "bg-purple-500",
  },
  {
    id: "implementer",
    name: "Implementer",
    description: "Disciplined, reliable, conservative, efficient. Turns ideas into practical actions.",
    strength: 70,
    color: "bg-yellow-500",
  },
  {
    id: "resource-investigator",
    name: "Resource Investigator",
    description: "Extrovert, enthusiastic, communicative. Explores opportunities and develops contacts.",
    strength: 55,
    color: "bg-pink-500",
  },
  {
    id: "team-worker",
    name: "Team Worker",
    description: "Cooperative, perceptive, diplomatic. Listens and averts friction.",
    strength: 90,
    color: "bg-indigo-500",
  },
  {
    id: "completer-finisher",
    name: "Completer Finisher",
    description: "Painstaking, conscientious, anxious. Searches out errors. Polishes and perfects.",
    strength: 60,
    color: "bg-orange-500",
  },
  {
    id: "specialist",
    name: "Specialist",
    description: "Single-minded, self-starting, dedicated. Provides knowledge and skills in rare supply.",
    strength: 40,
    color: "bg-teal-500",
  },
]

const categories = [
  { name: "Technical Discussion", count: 145 },
  { name: "Project Planning", count: 87 },
  { name: "Problem Solving", count: 112 },
  { name: "Team Coordination", count: 76 },
  { name: "Client Communication", count: 53 },
]

const tones = [
  { name: "Analytical", count: 120 },
  { name: "Collaborative", count: 95 },
  { name: "Directive", count: 65 },
  { name: "Supportive", count: 110 },
  { name: "Critical", count: 40 },
]

// Sample text analysis results with sentiment
const textAnalysisResults = [
  {
    text: "We should establish clear milestones for the next sprint.",
    category: "Project Planning",
    role: "Coordinator",
    tone: "Directive",
    sentiment: {
      score: 0.65,
      label: "Positive",
      confidence: 0.82,
    },
  },
  {
    text: "I've researched three potential solutions to our performance bottleneck.",
    category: "Problem Solving",
    role: "Resource Investigator",
    tone: "Analytical",
    sentiment: {
      score: 0.72,
      label: "Positive",
      confidence: 0.88,
    },
  },
  {
    text: "Let's make sure everyone has a chance to share their perspective.",
    category: "Team Coordination",
    role: "Team Worker",
    tone: "Supportive",
    sentiment: {
      score: 0.85,
      label: "Positive",
      confidence: 0.91,
    },
  },
  {
    text: "The current approach won't scale; we need to rethink our architecture.",
    category: "Technical Discussion",
    role: "Plant",
    tone: "Critical",
    sentiment: {
      score: -0.45,
      label: "Negative",
      confidence: 0.76,
    },
  },
  {
    text: "I'll take responsibility for implementing the new authentication flow.",
    category: "Technical Discussion",
    role: "Implementer",
    tone: "Collaborative",
    sentiment: {
      score: 0.58,
      label: "Positive",
      confidence: 0.79,
    },
  },
  {
    text: "This deadline is impossible to meet with our current resources.",
    category: "Project Planning",
    role: "Monitor Evaluator",
    tone: "Critical",
    sentiment: {
      score: -0.68,
      label: "Negative",
      confidence: 0.85,
    },
  },
  {
    text: "I'm concerned that we're overlooking some important security considerations.",
    category: "Technical Discussion",
    role: "Completer Finisher",
    tone: "Analytical",
    sentiment: {
      score: -0.32,
      label: "Negative",
      confidence: 0.71,
    },
  },
  {
    text: "Great work on the UI redesign, it looks fantastic!",
    category: "Team Coordination",
    role: "Team Worker",
    tone: "Supportive",
    sentiment: {
      score: 0.92,
      label: "Positive",
      confidence: 0.95,
    },
  },
]

// Add this after the tones array
const sentiments = [
  { name: "Positive", count: textAnalysisResults.filter((r) => r.sentiment.label === "Positive").length },
  { name: "Neutral", count: textAnalysisResults.filter((r) => r.sentiment.label === "Neutral").length },
  { name: "Negative", count: textAnalysisResults.filter((r) => r.sentiment.label === "Negative").length },
]

const teamMembers = [
  {
    name: "Alex Johnson",
    primaryRole: "Coordinator",
    secondaryRole: "Team Worker",
    contribution: 87,
  },
  {
    name: "Sam Williams",
    primaryRole: "Plant",
    secondaryRole: "Specialist",
    contribution: 76,
  },
  {
    name: "Jamie Smith",
    primaryRole: "Shaper",
    secondaryRole: "Implementer",
    contribution: 92,
  },
  {
    name: "Taylor Brown",
    primaryRole: "Monitor Evaluator",
    secondaryRole: "Completer Finisher",
    contribution: 81,
  },
  {
    name: "Morgan Davis",
    primaryRole: "Resource Investigator",
    secondaryRole: "Coordinator",
    contribution: 73,
  },
]

// Add this function before the Dashboard component
function getSentimentColor(sentiment) {
  if (sentiment.label === "Positive") return "bg-green-100 text-green-800 border-green-300"
  if (sentiment.label === "Negative") return "bg-red-100 text-red-800 border-red-300"
  return "bg-gray-100 text-gray-800 border-gray-300"
}

function getSentimentIcon(sentiment) {
  if (sentiment.label === "Positive") return "👍"
  if (sentiment.label === "Negative") return "👎"
  return "😐"
}

export default function Dashboard() {
  const [selectedRole, setSelectedRole] = useState("all")

  // Calculate team coverage score (how well the team covers all Belbin roles)
  const coverageScore = Math.round(
    (belbinRoles.reduce((sum, role) => sum + role.strength, 0) / (belbinRoles.length * 100)) * 100,
  )

  // Find strongest and weakest roles
  const strongestRole = [...belbinRoles].sort((a, b) => b.strength - a.strength)[0]
  const weakestRole = [...belbinRoles].sort((a, b) => a.strength - b.strength)[0]

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <div className="flex flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <div className="flex items-center gap-2">
            <BarChart className="h-6 w-6" />
            <h1 className="text-xl font-semibold">Team Belbin Analysis Dashboard</h1>
          </div>
          <div className="ml-auto flex items-center gap-4">
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                {belbinRoles.map((role) => (
                  <SelectItem key={role.id} value={role.id}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline">Export Report</Button>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Team Coverage Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{coverageScore}%</div>
                <Progress value={coverageScore} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-2">Overall team balance across all Belbin roles</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Strongest Role</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{strongestRole.name}</div>
                <Progress value={strongestRole.strength} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-2">{strongestRole.strength}% coverage</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Weakest Role</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{weakestRole.name}</div>
                <Progress value={weakestRole.strength} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-2">{weakestRole.strength}% coverage</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Analyzed Sentences</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{textAnalysisResults.length}</div>
                <p className="text-xs text-muted-foreground mt-2">From team communications</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Sentiment Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold flex items-center gap-2">
                  {sentiments.find((s) => s.name === "Positive")?.count >
                  sentiments.find((s) => s.name === "Negative")?.count
                    ? "👍 Positive"
                    : "👎 Negative"}
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div
                    className="flex-1 bg-green-100 h-2 rounded-full"
                    style={{
                      width: `${(sentiments.find((s) => s.name === "Positive")?.count / textAnalysisResults.length) * 100}%`,
                    }}
                  ></div>
                  <div
                    className="flex-1 bg-gray-100 h-2 rounded-full"
                    style={{
                      width: `${(sentiments.find((s) => s.name === "Neutral")?.count / textAnalysisResults.length) * 100}%`,
                    }}
                  ></div>
                  <div
                    className="flex-1 bg-red-100 h-2 rounded-full"
                    style={{
                      width: `${(sentiments.find((s) => s.name === "Negative")?.count / textAnalysisResults.length) * 100}%`,
                    }}
                  ></div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Overall sentiment in team communications</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="roles">
            <TabsList>
              <TabsTrigger value="roles">Belbin Roles</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
              <TabsTrigger value="tones">Tones</TabsTrigger>
              <TabsTrigger value="sentiment">Sentiment</TabsTrigger>
              <TabsTrigger value="team">Team Members</TabsTrigger>
              <TabsTrigger value="analysis">Text Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value="roles" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Belbin Role Distribution</CardTitle>
                  <CardDescription>How well your team covers the 9 Belbin team roles</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px] flex items-center justify-center">
                    <RadarChart className="h-64 w-64 text-muted-foreground" />
                    <div className="ml-8 grid grid-cols-1 gap-4">
                      {belbinRoles.map((role) => (
                        <div key={role.id} className="flex items-center gap-2">
                          <div className={`h-3 w-3 rounded-full ${role.color}`} />
                          <div className="flex-1">
                            <div className="flex justify-between">
                              <span className="font-medium">{role.name}</span>
                              <span>{role.strength}%</span>
                            </div>
                            <Progress value={role.strength} className="h-2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <p className="text-sm text-muted-foreground">
                    A balanced team should have good coverage across all roles. Consider developing skills in{" "}
                    {weakestRole.name} to improve team balance.
                  </p>
                </CardFooter>
              </Card>

              <div className="grid gap-4 md:grid-cols-2">
                {belbinRoles.map((role) => (
                  <Card key={role.id}>
                    <CardHeader>
                      <CardTitle>{role.name}</CardTitle>
                      <CardDescription>{role.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <Progress value={role.strength} className="h-2" />
                          <div className="mt-1 flex justify-between text-sm">
                            <span>Team Coverage</span>
                            <span className="font-medium">{role.strength}%</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="categories" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Communication Categories</CardTitle>
                  <CardDescription>Distribution of communication by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px] flex items-center justify-center">
                    <PieChart className="h-64 w-64 text-muted-foreground" />
                    <div className="ml-8 grid grid-cols-1 gap-4">
                      {categories.map((category) => (
                        <div key={category.name} className="flex items-center justify-between gap-2">
                          <span className="font-medium">{category.name}</span>
                          <Badge variant="outline">{category.count}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tones" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Communication Tones</CardTitle>
                  <CardDescription>Distribution of communication by tone</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px] flex items-center justify-center">
                    <BarChart className="h-64 w-64 text-muted-foreground" />
                    <div className="ml-8 grid grid-cols-1 gap-4">
                      {tones.map((tone) => (
                        <div key={tone.name} className="flex items-center justify-between gap-2">
                          <span className="font-medium">{tone.name}</span>
                          <Badge variant="outline">{tone.count}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sentiment" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Sentiment Distribution</CardTitle>
                  <CardDescription>Distribution of sentiment across team communications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px] flex items-center justify-center">
                    <PieChart className="h-64 w-64 text-muted-foreground" />
                    <div className="ml-8 grid grid-cols-1 gap-4">
                      {sentiments.map((sentiment) => (
                        <div key={sentiment.name} className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{sentiment.name}</span>
                            <span>
                              {sentiment.name === "Positive" ? "👍" : sentiment.name === "Negative" ? "👎" : "😐"}
                            </span>
                          </div>
                          <Badge variant="outline">{sentiment.count}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sentiment by Role</CardTitle>
                  <CardDescription>How sentiment varies across different Belbin roles</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {belbinRoles.map((role) => {
                      const roleResults = textAnalysisResults.filter((r) => r.role === role.name)
                      const positiveCount = roleResults.filter((r) => r.sentiment.label === "Positive").length
                      const negativeCount = roleResults.filter((r) => r.sentiment.label === "Negative").length
                      const neutralCount = roleResults.filter((r) => r.sentiment.label === "Neutral").length
                      const total = roleResults.length

                      if (total === 0) return null

                      return (
                        <div key={role.id} className="flex flex-col space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold">{role.name}</h3>
                            <span className="text-sm text-muted-foreground">{total} messages</span>
                          </div>
                          <div className="flex h-2 w-full overflow-hidden rounded-full bg-gray-100">
                            <div className="bg-green-400" style={{ width: `${(positiveCount / total) * 100}%` }}></div>
                            <div className="bg-gray-300" style={{ width: `${(neutralCount / total) * 100}%` }}></div>
                            <div className="bg-red-400" style={{ width: `${(negativeCount / total) * 100}%` }}></div>
                          </div>
                          <div className="flex text-xs justify-between">
                            <span>Positive: {positiveCount}</span>
                            <span>Neutral: {neutralCount}</span>
                            <span>Negative: {negativeCount}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analysis" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Text Analysis Results</CardTitle>
                  <CardDescription>Sentence-level analysis of team communications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {textAnalysisResults.map((result, index) => (
                      <div key={index} className="rounded-lg border p-4">
                        <p className="text-sm mb-2">"{result.text}"</p>
                        <div className="flex flex-wrap gap-2 mb-2">
                          <Badge variant="outline">Category: {result.category}</Badge>
                          <Badge variant="secondary">Role: {result.role}</Badge>
                          <Badge>Tone: {result.tone}</Badge>
                        </div>
                        <div
                          className={`flex items-center gap-2 p-2 rounded-md border ${getSentimentColor(result.sentiment)}`}
                        >
                          <span className="text-lg">{getSentimentIcon(result.sentiment)}</span>
                          <div className="flex-1">
                            <div className="flex justify-between">
                              <span className="font-medium">Sentiment: {result.sentiment.label}</span>
                              <span>Score: {result.sentiment.score.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span>Confidence: {(result.sentiment.confidence * 100).toFixed(0)}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    Load More Results
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="team" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Team Member Profiles</CardTitle>
                  <CardDescription>Individual Belbin profiles and contributions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {teamMembers.map((member) => (
                      <div key={member.name} className="flex flex-col space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">{member.name}</h3>
                          <span className="text-sm text-muted-foreground">Contribution: {member.contribution}%</span>
                        </div>
                        <Progress value={member.contribution} className="h-2" />
                        <div className="flex gap-2 mt-1">
                          <Badge variant="secondary">{member.primaryRole}</Badge>
                          <Badge variant="outline">{member.secondaryRole}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Team Reflection</CardTitle>
                  <CardDescription>How efficiently the team captures all aspects of each role</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold mb-2">Strengths</h3>
                      <p className="text-sm">
                        The team shows excellent coverage in Team Worker (
                        {belbinRoles.find((r) => r.id === "team-worker")?.strength}%) and Monitor Evaluator (
                        {belbinRoles.find((r) => r.id === "monitor-evaluator")?.strength}%) roles, indicating strong
                        collaboration and analytical capabilities.
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold mb-2">Areas for Improvement</h3>
                      <p className="text-sm">
                        The team could benefit from developing more Plant (
                        {belbinRoles.find((r) => r.id === "plant")?.strength}%) and Specialist (
                        {belbinRoles.find((r) => r.id === "specialist")?.strength}%) capabilities to enhance innovation
                        and specialized knowledge.
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold mb-2">Recommendations</h3>
                      <ul className="text-sm list-disc pl-5 space-y-1">
                        <li>Encourage more creative thinking sessions to develop Plant characteristics</li>
                        <li>Consider training or hiring to strengthen the Specialist role</li>
                        <li>Balance the strong Shaper energy with more Team Worker interactions</li>
                        <li>Leverage the strong Coordinator presence to better delegate tasks</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Card>
            <CardHeader>
              <CardTitle>Role Coverage Trends</CardTitle>
              <CardDescription>How team role coverage has changed over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center">
                <LineChart className="h-64 w-full text-muted-foreground" />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">Previous Period</Button>
              <Button variant="outline">Next Period</Button>
            </CardFooter>
          </Card>
        </main>
      </div>
    </div>
  )
}

