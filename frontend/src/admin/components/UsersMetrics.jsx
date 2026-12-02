import React from 'react';

export function UsersMetrics({ users = [] }) {
  const total = users.length;
  const googleCount = users.filter((u) => u.authProvider === 'google').length;
  const localCount = users.filter((u) => u.authProvider === 'local').length;
  const adminCount = users.filter((u) => u.role === 'admin').length;

  const cards = [
    {
      label: 'Total Registered',
      code: 'ALL',
      value: total,
      sub: 'Registered clientele'
    },
    {
      label: 'Google Sign-In',
      code: 'OAUTH',
      value: googleCount,
      sub: `${total > 0 ? Math.round((googleCount / total) * 100) : 0}% of accounts`
    },
    {
      label: 'Email & Password',
      code: 'LOCAL',
      value: localCount,
      sub: `${total > 0 ? Math.round((localCount / total) * 100) : 0}% of accounts`
    },
    {
      label: 'Administrators',
      code: 'ADMIN',
      value: adminCount,
      sub: 'Management access'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className="p-4 rounded-lg border border-border bg-card flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">{c.label}</span>
            <span className="text-[10px] font-mono text-muted-foreground/70">{c.code}</span>
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold tracking-tight text-foreground tabular-nums">
              {c.value}
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5 tabular-nums">{c.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
