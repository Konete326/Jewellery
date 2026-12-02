import React from 'react';
import { Key, Shield, ShieldAlert, User, Eye, UserX, UserCheck } from 'lucide-react';
import { GoogleIcon } from '@/components/google-icon';

export function UsersTable({
  users = [],
  onViewActivities,
  onRoleChange,
  onStatusToggle,
  currentAdminEmail
}) {
  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return '—';
    }
  };

  const formatTimeAgo = (dateString) => {
    if (!dateString) return 'Never';
    try {
      const d = new Date(dateString);
      const diffMs = Date.now() - d.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      const diffDays = Math.floor(diffHours / 24);
      if (diffDays < 7) return `${diffDays}d ago`;
      return formatDate(dateString);
    } catch {
      return '—';
    }
  };

  const getInitials = (name = 'User') => {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('') || 'U';
  };

  if (!users.length) {
    return (
      <div className="py-16 text-center border border-dashed border-border rounded-xl bg-card/40">
        <User className="size-10 mx-auto text-muted-foreground/60 mb-3" />
        <h4 className="font-serif text-base font-semibold text-foreground">No Users Found</h4>
        <p className="text-xs text-muted-foreground max-w-sm mx-auto mt-1">
          No registered clientele or collectors match the selected criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="border-b border-border bg-muted/30 text-muted-foreground uppercase text-[10px] tracking-wider font-mono font-medium">
            <th className="py-3 px-4">Client / Collector</th>
            <th className="py-3 px-4">Auth Method</th>
            <th className="py-3 px-4">Role</th>
            <th className="py-3 px-4">Status</th>
            <th className="py-3 px-4">Joined</th>
            <th className="py-3 px-4">Last Activity</th>
            <th className="py-3 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {users.map((user) => {
            const isGoogle = user.authProvider === 'google';
            const isAdmin = user.role === 'admin';
            const isActive = user.isActive !== false;
            const isSelf = user.email?.toLowerCase() === currentAdminEmail?.toLowerCase();

            return (
              <tr
                key={user._id}
                className="hover:bg-muted/40 transition-none group"
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        referrerPolicy="no-referrer"
                        className="size-8 rounded-full object-cover border border-border/80 shrink-0"
                        title={user.name}
                      />
                    ) : (
                      <div
                        className="size-8 rounded-full bg-muted text-foreground border border-border flex items-center justify-center font-semibold text-xs shrink-0"
                        title={user.name}
                      >
                        {getInitials(user.name)}
                      </div>
                    )}
                    <div className="min-w-0 max-w-[150px] sm:max-w-[220px]">
                      <p className="font-medium text-foreground truncate line-clamp-1 flex items-center" title={user.name}>
                        <span className="truncate">{user.name}</span>
                        {isSelf && (
                          <span className="ml-1.5 text-[9px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground shrink-0">
                            You
                          </span>
                        )}
                      </p>
                      <p className="text-[11px] text-muted-foreground truncate font-mono" title={user.email}>
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-3 px-4">
                  {isGoogle ? (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-foreground">
                      <GoogleIcon className="size-3.5 shrink-0" />
                      Google
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
                      <Key className="size-3 shrink-0" />
                      Email
                    </span>
                  )}
                </td>

                <td className="py-3 px-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider border ${
                      isAdmin
                        ? 'bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/25'
                        : 'bg-muted/60 text-muted-foreground border-border'
                    }`}
                  >
                    {isAdmin ? (
                      <Shield className="size-3 shrink-0" />
                    ) : (
                      <User className="size-3 shrink-0" />
                    )}
                    <span>{user.role}</span>
                  </span>
                </td>

                <td className="py-3 px-4">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-mono ${
                      isActive
                        ? 'text-foreground'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    <span className={`size-1.5 rounded-full ${isActive ? 'bg-emerald-600' : 'bg-rose-500'}`} />
                    <span>{isActive ? 'Active' : 'Deactivated'}</span>
                  </span>
                </td>

                <td className="py-3 px-4 text-muted-foreground font-mono text-[11px] tabular-nums">
                  {formatDate(user.createdAt)}
                </td>

                <td className="py-3 px-4 text-muted-foreground font-mono text-[11px] tabular-nums">
                  {formatTimeAgo(user.lastLoginAt || user.updatedAt)}
                </td>

                <td className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onViewActivities && onViewActivities(user)}
                      title="View client activity & dossier"
                      className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-none cursor-pointer"
                    >
                      <Eye className="size-4" />
                    </button>

                    <button
                      type="button"
                      disabled={isSelf}
                      onClick={() => onRoleChange && onRoleChange(user)}
                      title={isSelf ? 'Cannot modify own privileges' : (isAdmin ? 'Demote to Customer' : 'Promote to Administrator')}
                      className={`p-1.5 rounded-md text-muted-foreground transition-none ${
                        isSelf
                          ? 'opacity-30 cursor-not-allowed'
                          : 'hover:text-amber-700 dark:hover:text-amber-400 hover:bg-amber-500/10 cursor-pointer'
                      }`}
                    >
                      {isAdmin ? <ShieldAlert className="size-4" /> : <Shield className="size-4" />}
                    </button>

                    <button
                      type="button"
                      disabled={isSelf}
                      onClick={() => onStatusToggle && onStatusToggle(user)}
                      title={isSelf ? 'Cannot deactivate own account' : (isActive ? 'Deactivate Account' : 'Activate Account')}
                      className={`p-1.5 rounded-md transition-none ${
                        isSelf
                          ? 'opacity-30 cursor-not-allowed text-muted-foreground'
                          : isActive
                          ? 'text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer'
                          : 'text-rose-600 hover:text-foreground hover:bg-muted cursor-pointer'
                      }`}
                    >
                      {isActive ? <UserX className="size-4" /> : <UserCheck className="size-4" />}
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
