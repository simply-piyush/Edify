"use client";

import { useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Shield,
  Users,
  DollarSign,
  CheckCircle,
  Lock,
  Database,
  Mail,
  ArrowRight,
  Zap,
  Award,
  BarChart3,
  Clock,
  FileCheck,
  Phone,
} from "lucide-react";
import { HeaderLandingPage } from "./HeaderLandingPage";
import { useNavigate } from "react-router-dom";

export default function EdifyLanding() {
  const Navigate = useNavigate();
  const featuresRef = useRef(null);
  const techRef = useRef(null);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  useEffect(() => {
    const scrollContainer = (ref, speed = 1) => {
      if (!ref.current) return;

      let scrollPos = 0;
      const scroll = () => {
        if (!ref.current) return;
        scrollPos += speed;
        if (scrollPos >= ref.current.scrollWidth / 2) {
          scrollPos = 0;
        }
        ref.current.scrollLeft = scrollPos;
      };

      const interval = setInterval(scroll, 30);
      return () => clearInterval(interval);
    };

    const cleanup1 = scrollContainer(featuresRef, 1);
    const cleanup2 = scrollContainer(techRef, 0.8);

    return () => {
      cleanup1?.();
      cleanup2?.();
    };
  }, []);

  const features = [
    {
      icon: DollarSign,
      title: "Cost-Effective Solution",
      description:
        "Enterprise-grade features at a fraction of the cost. No hidden fees, transparent pricing for schools of all sizes.",
      color: "bg-purple-700",
      textColor: "text-white",
    },
    {
      icon: Users,
      title: "Role-Based Access",
      description:
        "Granular permission system with dedicated portals for administrators, accountants, and teachers.",
      color: "bg-yellow-300",
      textColor: "text-neutral-900",
    },
    {
      icon: BarChart3,
      title: "Accountant Dashboard",
      description:
        "Dedicated interface for fee management with full modification rights and financial reporting capabilities.",
      color: "bg-purple-700",
      textColor: "text-white",
    },
    {
      icon: FileCheck,
      title: "Teacher Interface",
      description:
        "Streamlined attendance marking with read-only access to student records for enhanced data protection.",
      color: "bg-yellow-300",
      textColor: "text-neutral-900",
    },
    {
      icon: Lock,
      title: "Administrator Control",
      description:
        "Complete system oversight with unlimited editing rights, user management, and configuration access.",
      color: "bg-purple-700",
      textColor: "text-white",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Supabase-powered infrastructure with row-level security policies and encrypted data transmission.",
      color: "bg-yellow-300",
      textColor: "text-neutral-900",
    },
  ];

  const benefits = [
    { icon: Zap, text: "Real-time Data Synchronization" },
    { icon: Clock, text: "99.9% Uptime Guarantee" },
    { icon: Award, text: "Compliant with Data Protection Standards" },
    { icon: Database, text: "Automatic Backups & Recovery" },
  ];

  return (
    <>
      <HeaderLandingPage />
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
<section
  className="relative overflow-hidden flex items-center justify-center px-4 sm:px-6"
  style={{ minHeight: "calc(100vh - 69px)" }}
>
  {/* Background overlay */}
  <div className="absolute inset-0 bg-linear-to-br from-purple-700/10 via-transparent to-yellow-300/10"></div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto w-full">
    <div className="text-center max-w-4xl mx-auto">
      {/* Title */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight tracking-tight">
        Transform School
        <br />
        <span className="bg-linear-to-r from-purple-700 to-yellow-300 bg-clip-text text-transparent">
          Management
        </span>
      </h1>

      {/* Subtitle */}
      <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-10 leading-relaxed px-2">
        A comprehensive, secure, and affordable platform designed for
        modern educational institutions. Streamline operations with
        intelligent role-based access.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
        <Button
          size="lg"
          className="bg-purple-700 hover:bg-purple-800 text-white font-semibold px-8 py-4 sm:py-6 text-base sm:text-lg group rounded-full w-[50vw] sm:w-auto"
          onClick={() => Navigate("/authadmin")}
        >
          For Institutions
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="border-2 border-purple-700 text-purple-700 hover:bg-purple-50 font-semibold px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full w-[50vw] sm:w-auto"
          onClick={() => Navigate("/auth")}
        >
          For Students
        </Button>
      </div>

      {/* Benefits */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-sm sm:text-base text-muted-foreground mb-8 px-4">
        {benefits.map((benefit, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <benefit.icon className="w-4 h-4 text-purple-700" />
            <span>{benefit.text}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

        <Separator className="max-w-7xl mx-auto" />

        {/* Features Grid */}
        <section id="features" className="max-w-screen mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-yellow-100 text-yellow-700 border-yellow-300 font-semibold">
              Features
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 tracking-tight">
              Everything You Need in One Platform
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Purpose-built tools that adapt to your school's unique workflow
              with precision and flexibility
            </p>
          </div>

          <div
            ref={featuresRef}
            className="flex gap-6 overflow-x-hidden pb-4"
            style={{ scrollBehavior: "auto" }}
          >
            {[...features, ...features].map((feature, idx) => (
              <Card
                key={idx}
                className="shrink-0 w-80 sm:h-80 border border-border hover:border-purple-300 transition-all duration-300  group"
              >
                <CardHeader className="space-y-4 h-full flex flex-col">
                  <div
                    className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className={`w-7 h-7 ${feature.textColor}`} />
                  </div>
                  <CardTitle className="text-xl text-foreground">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground flex-1">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-linear-to-br from-purple-700 to-purple-900 py-24">
          <div className="max-w-screen mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-yellow-300 text-neutral-900 font-semibold">
                Technology
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 tracking-tight">
                Built on Modern, Secure Infrastructure
              </h2>
              <p className="text-xl text-purple-100 max-w-3xl mx-auto">
                Leveraging industry-leading technology to ensure your data is
                always safe, accessible, and compliant
              </p>
            </div>

            <div
              ref={techRef}
              className="flex gap-8 overflow-x-hidden pb-4"
              style={{ scrollBehavior: "auto" }}
            >
              {[
                {
                  icon: Database,
                  title: "Supabase Backend",
                  description:
                    "PostgreSQL database with real-time capabilities, automatic scaling, and enterprise-grade reliability ensuring 99.9% uptime.",
                },
                {
                  icon: Shield,
                  title: "Row-Level Security",
                  description:
                    "Database-enforced policies validate every query. Users only access authorized data with zero exceptions or bypasses.",
                },
                {
                  icon: Lock,
                  title: "Multi-Layer Authentication",
                  description:
                    "Secure authentication with JWT tokens, encrypted connections, and optional two-factor authentication for sensitive accounts.",
                },
                {
                  icon: CheckCircle,
                  title: "Audit & Compliance",
                  description:
                    "Comprehensive logging and audit trails for all data modifications. Full compliance with educational data protection standards.",
                },
                {
                  icon: Database,
                  title: "Supabase Backend",
                  description:
                    "PostgreSQL database with real-time capabilities, automatic scaling, and enterprise-grade reliability ensuring 99.9% uptime.",
                },
                {
                  icon: Shield,
                  title: "Row-Level Security",
                  description:
                    "Database-enforced policies validate every query. Users only access authorized data with zero exceptions or bypasses.",
                },
                {
                  icon: Lock,
                  title: "Multi-Layer Authentication",
                  description:
                    "Secure authentication with JWT tokens, encrypted connections, and optional two-factor authentication for sensitive accounts.",
                },
                {
                  icon: CheckCircle,
                  title: "Audit & Compliance",
                  description:
                    "Comprehensive logging and audit trails for all data modifications. Full compliance with educational data protection standards.",
                },
              ].map((tech, idx) => (
                <Card
                  key={idx}
                  className="shrink-0 w-80 sm:h-80 border-0 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all"
                >
                  <CardHeader className="h-full flex flex-col">
                    <div className="w-12 h-12 bg-yellow-300 rounded-lg flex items-center justify-center mb-4">
                      <tech.icon className="w-6 h-6 text-neutral-900" />
                    </div>
                    <CardTitle className="text-xl text-white mb-4">
                      {tech.title}
                    </CardTitle>
                    <CardDescription className="text-purple-100 text-sm leading-relaxed flex-1">
                      {tech.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Role Showcase */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-purple-100 text-purple-700 border-purple-200 font-semibold">
              Access Control
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 tracking-tight">
              Tailored Access for Every Role
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Each user gets exactly what they need—streamlined, focused, secure
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Administrator */}
            <Card className="border border-neutral-200 hover:border-purple-300 transition-all hover:shadow-lg">
              <CardContent className="p-8 flex flex-col h-full">
                <div className="w-12 h-12 bg-purple-700 rounded-lg flex items-center justify-center mb-6">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Administrator
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-1 leading-relaxed">
                  Complete system control. Manage users, configure settings, and
                  access all data with unrestricted permissions.
                </p>
                <div className="flex flex-wrap gap-1 sm:gap-2 pt-4 border-t border-neutral-200">
                  <Badge variant="outline" className="text-xs">
                    Full Access
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    User Management
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Config
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Accountant */}
            <Card className="border border-neutral-200 hover:border-yellow-300 transition-all hover:shadow-lg">
              <CardContent className="p-8 flex flex-col h-full">
                <div className="w-12 h-12 bg-yellow-300 rounded-lg flex items-center justify-center mb-6">
                  <DollarSign className="w-6 h-6 text-neutral-900" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Accountant
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-1 leading-relaxed">
                  Dedicated financial management. Handle fee records, payment
                  tracking, and generate reports effortlessly.
                </p>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-200">
                  <Badge variant="outline" className="text-xs">
                    Fee Management
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Payments
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Reports
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Teacher */}
            <Card className="border border-neutral-200 hover:border-neutral-400 transition-all hover:shadow-lg">
              <CardContent className="p-8 flex flex-col h-full">
                <div className="w-12 h-12 bg-neutral-900 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Teacher
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-1 leading-relaxed">
                  Streamlined attendance marking. View student records with
                  read-only access for data security.
                </p>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-200">
                  <Badge variant="outline" className="text-xs">
                    Attendance
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    View Only
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Secure
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-neutral-900 py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                Get in Touch
              </h2>
              <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
                Have questions? Our team is here to help. Reach out directly or
                schedule a call.
              </p>
            </div>

            <div className="grid sm:w-[30vw] gap-8 max-w-2xl mx-auto">
              {/* Email */}
              <a
                href="mailto:piyush.singh.formal@gmail.com"
                className="group p-6 border border-neutral-700 rounded-lg hover:border-purple-400 hover:shadow-md transition-all bg-neutral-800"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-700 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-purple-600 transition-colors">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-white group-hover:text-purple-300 transition-colors">
                      Email
                    </p>
                    <p className="text-sm text-neutral-400 truncate">
                      piyush.singh.formal@gmail.com
                    </p>
                  </div>
                </div>
              </a>

              {/* Phone */}
            </div>

            <div className="flex justify-center mt-12">
              <Button
                size="lg"
                className="bg-purple-700 hover:bg-purple-800 text-white font-semibold px-8 rounded-full"
                onClick={() =>
                  (window.location.href =
                    "mailto:piyush.singh.formal@gmail.com")
                }
              >
                Send Email
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-neutral-900 text-white py-12 border-t border-neutral-800">
          <div className="max-w-screen mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              
              <p className="text-neutral-400 sm:text-start text-center">
                © 2025 Edify. Empowering educational institutions with modern
                technology.
              </p>
              <div className="flex gap-4">
                <Badge
                  variant="outline"
                  className="bg-purple-700/10 text-purple-300 border-purple-700/30 font-semibold"
                >
                  Secure
                </Badge>
                <Badge
                  variant="outline"
                  className="bg-yellow-300/10 text-yellow-300 border-yellow-300/30 font-semibold"
                >
                  Reliable
                </Badge>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
