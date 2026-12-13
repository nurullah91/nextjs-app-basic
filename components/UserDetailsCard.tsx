"use client";

import { useEffect, useState } from "react";

interface UserDetails {
  id: number;
  name: string;
  email: string;
  role: string;
  framework: string;
}

export default function UserDetailsCard() {
  const [user, setUser] = useState<UserDetails | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/user-details")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load user details");
        return res.json() as Promise<UserDetails>;
      })
      .then((data) => {
        if (active) setUser(data);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <aside className="api-card" aria-label="Server API preview">
      <div className="api-card-header">
        <span>GET /api/user-details</span>
        <span className="pill pill-cyan">200 OK</span>
      </div>

      {error ? (
        <p className="api-label">Could not load user details.</p>
      ) : !user ? (
        <p className="api-label">Loading user details...</p>
      ) : (
        <div>
          <div className="api-row">
            <span className="api-label">Name</span>
            <span className="api-value">{user.name}</span>
          </div>
          <div className="api-row">
            <span className="api-label">Email</span>
            <span className="api-value">{user.email}</span>
          </div>
          <div className="api-row">
            <span className="api-label">Role</span>
            <span className="api-value">{user.role}</span>
          </div>
          <div className="api-row">
            <span className="api-label">Framework</span>
            <span className="api-value">{user.framework}</span>
          </div>
        </div>
      )}
    </aside>
  );
}
