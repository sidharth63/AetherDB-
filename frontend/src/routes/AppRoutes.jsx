import { Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "../layouts/AppLayout";

import Dashboard from "../pages/Dashboard";
import Upload from "../pages/Upload";
import SchemaExplorer from "../pages/SchemaExplorer";
import SQLPlayground from "../pages/SQLPlayground";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Dashboard />} />

        <Route path="upload" element={<Upload />} />

        <Route path="schema" element={<SchemaExplorer />} />

        <Route path="sql" element={<SQLPlayground />} />

        <Route path="history" element={<Dashboard />} />

        <Route path="chat" element={<Dashboard />} />

        <Route path="analytics" element={<Dashboard />} />

        <Route path="settings" element={<Dashboard />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}