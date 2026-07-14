import AIAssistant from "../pages/AIAssistant";
import { Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "../layouts/AppLayout";

import Dashboard from "../pages/Dashboard";
import Upload from "../pages/Upload";
import SchemaExplorer from "../pages/SchemaExplorer";
import SQLPlayground from "../pages/SQLPlayground";
import Login from "../pages/Login/Login";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Protected Application */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />

        <Route path="upload" element={<Upload />} />

        <Route path="schema" element={<SchemaExplorer />} />

        <Route path="sql" element={<SQLPlayground />} />

        <Route path="history" element={<Dashboard />} />

        <Route path="chat" element={<AIAssistant />} />

        <Route path="analytics" element={<Dashboard />} />

        <Route path="settings" element={<Dashboard />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
}