"use client";
import { useState } from "react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { useAdminStats } from "@/hooks/useAdminStats";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Dashboard } from "@/components/admin/Dashboard/Dashboard";
import { CTFManagement } from "@/components/admin/CTF/CTFManagement";
import { LibraryManagement } from "@/components/admin/Library/LibraryManagement";
import { LearningManagement } from "@/components/admin/Learning/LearningManagement";
import { CoursesManagement } from "@/components/admin/Courses/CoursesManagement";
import { ArticlesManagement } from "@/components/admin/Articles/ArticlesManagement";
import { UserManagement } from "@/components/admin/Users/UserManagement";

export default function AdminPage() {
  const { isAdmin, loading, logout } = useAdminAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const stats = useAdminStats();

  if (loading || !isAdmin) {
    return (
      <div className="min-h-screen bg-black text-green-400 font-mono flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-green-400 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p>Authenticating admin access...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">
      <AdminHeader onLogout={logout} />
      <div className="flex">
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6">
          {activeTab === "dashboard" && <Dashboard stats={stats} />}
          {activeTab === "ctf" && <CTFManagement />}
          {activeTab === "library" && <LibraryManagement />}
          {activeTab === "learning" && <LearningManagement />}
          {activeTab === "courses" && <CoursesManagement />}
          {activeTab === "articles" && <ArticlesManagement />}
          {activeTab === "users" && <UserManagement />}
        </main>
      </div>
    </div>
  );
}
