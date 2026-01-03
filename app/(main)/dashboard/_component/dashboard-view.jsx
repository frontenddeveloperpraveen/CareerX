"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  LineChart,
  Brain,
  Rupee,
  Users,
  Clock,
  ChevronRight,
  Sparkles,
  BarChart3,
  Target,
  IndianRupee,
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

function sendCareerEmail(
  customMessage = "I would like deeper insights into my career path. Please share a detailed report."
) {
  const recipient = "thanusree944@gmail.com";
  const subject = "Request for Detailed Career Report";

  const body = `
Hello Career Expert,

${customMessage}

Thank you,
    `;

  const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoLink;
}

const DashboardView = ({ insights }) => {
  const salaryData = insights.salaryRanges.map((r) => ({
    name: r.role,
    min: r.min / 1000,
    median: r.median / 1000,
    max: r.max / 1000,
  }));

  const marketHealth = Math.round(
    (insights.growthRate * 10 +
      (insights.demandLevel === "high"
        ? 90
        : insights.demandLevel === "medium"
        ? 65
        : 40)) /
      2
  );

  const outlookConfig = {
    positive: {
      icon: TrendingUp,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    neutral: { icon: LineChart, color: "text-amber-600", bg: "bg-amber-50" },
    negative: { icon: TrendingDown, color: "text-rose-600", bg: "bg-rose-50" },
  };

  const outlook =
    outlookConfig[insights.marketOutlook] || outlookConfig.neutral;
  const OutlookIcon = outlook.icon;

  return (
    <div className="space-y-8 p-6 print:bg-slate-950 print:text-slate-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Market Intelligence
          </h1>
          <p className="text-muted-foreground mt-1">
            Strategic overview for {insights.industry || "your industry"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="gap-2">
            <Clock className="h-4 w-4" />
            Updated {format(new Date(insights.lastUpdated), "MMM dd, yyyy")}
          </Badge>
          <Button size="sm" className="gap-2" onClick={() => print()}>
            <Sparkles className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className={`₹ border-0 shadow-sm`}>
          <CardHeader className="flex flex-row justify-between pb-2">
            <CardTitle className="text-sm">Market Outlook</CardTitle>
            <OutlookIcon className={`h-5 w-5 ₹{outlook.color}`} />
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold capitalize ${
                insights.marketOutlook == "Positive"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {insights.marketOutlook}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Next update{" "}
              {formatDistanceToNow(new Date(insights.nextUpdate), {
                addSuffix: true,
              })}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Market Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{marketHealth}/100</div>
            <Progress value={marketHealth} className="mt-3" />
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Industry Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              +{insights.growthRate}%
            </div>
            <Progress value={insights.growthRate} className="mt-3" />
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Avg Salary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold flex items-center">
              <IndianRupee />
              {Math.round(
                salaryData.reduce((a, b) => a + b.median, 0) / salaryData.length
              )}
              K
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Across key roles
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts + Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Salary Distribution</CardTitle>
            <CardDescription>
              Min, median and max salaries (INR, thousands)
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[380px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salaryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(v) => `₹${v}K`} />
                <Legend />
                <Bar
                  dataKey="min"
                  fill="#cbd5e1"
                  name="Min"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="median"
                  fill="#6366f1"
                  name="Median"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="max"
                  fill="#0ea5e9"
                  name="Max"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
          <CardFooter className="text-sm text-muted-foreground">
            Source: Aggregated market data
          </CardFooter>
        </Card>

        <div className="space-y-6">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" />
                Top Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {insights.topSkills.map((skill, i) => (
                <div key={skill} className="flex justify-between items-center">
                  <span className="font-medium">{skill}</span>
                  <Badge variant="secondary">#{i + 1}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Recommended Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {insights.recommendedSkills.map((skill) => (
                <Badge key={skill} variant="outline" className="px-3 py-1.5">
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardContent className="p-6 flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Want deeper insights?</h3>
            <p className="text-muted-foreground">
              Email our Career Expert to get an Detail Report.
            </p>
          </div>
          <Button className="gap-2" onClick={sendCareerEmail}>
            Request Report
            <ChevronRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardView;
