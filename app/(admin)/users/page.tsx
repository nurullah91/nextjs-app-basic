import Link from "next/link";
import { Suspense } from "react";

interface GitHubUser {
  id: number;
  login: string;
  avatar_url?: string;
}

async function UsersList() {
  let users: GitHubUser[] = [];
  let failed = false;

  try {
    const res = await fetch("https://api.github.com/users?per_page=12");
    if (!res.ok) {
      failed = true;
    } else {
      users = (await res.json()) as GitHubUser[];
    }
  } catch {
    failed = true;
  }

  if (failed) {
    return (
      <div className="notice">
        Unable to reach the GitHub API right now (it may be rate-limited or
        offline). You can still test the dynamic route directly:{" "}
        <Link
          href="/users/1?name=octocat"
          style={{ textDecoration: "underline", fontWeight: 600 }}
        >
          /users/1?name=octocat
        </Link>
      </div>
    );
  }

  return (
    <div className="user-grid">
      {users.map((user) => (
        <Link
          key={user.id}
          href={{
            pathname: `/users/${user.id}`,
            query: { name: user.login },
          }}
          className="user-card"
        >
          {user.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.avatar_url}
              alt={user.login}
              className="avatar"
              loading="lazy"
            />
          ) : (
            <span className="avatar">
              {user.login.slice(0, 1).toUpperCase()}
            </span>
          )}
          <div className="user-meta">
            <div className="user-name">{user.login}</div>
            <div className="user-sub">ID #{user.id}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function UsersPage() {
  return (
    <div>
      <h1 className="page-title">Users Directory</h1>
      <p className="page-lead">
        Users fetched from GitHub&apos;s public API. Click any card to test
        dynamic routing.
      </p>

      <Suspense fallback={<div className="notice">Loading users...</div>}>
        <UsersList />
      </Suspense>
    </div>
  );
}
