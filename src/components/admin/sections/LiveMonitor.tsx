import React from 'react';
import { Activity, Server, Database, Globe, ArrowUpRight, Zap, ArrowDownRight, Clock, Shield } from 'lucide-react';

export function LiveMonitor() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Live Monitor</h1>
                <p>Real-time telemetry and infrastructure performance</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.2rem', marginBottom: '2rem' }}>
                <MetricCard title="System Uptime" value="99.99%" sub="Last 30 days" icon={<Activity />} color="var(--green)" />
                <MetricCard title="Active Sessions" value="2,410" sub="Peak: 3,200" icon={<Globe />} color="var(--accent)" />
                <MetricCard title="API Latency" value="42ms" sub="Avg response" icon={<Zap />} color="var(--teal)" />
                <MetricCard title="DB Load" value="24%" sub="Stable" icon={<Database />} color="var(--sky)" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                <div className="a-cd">
                    <div className="a-ch">
                        <div className="a-ct">Network Traffic (24h)</div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="a-btn a-btn-g" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }}>1H</button>
                            <button className="a-btn a-btn-p" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }}>24H</button>
                            <button className="a-btn a-btn-g" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }}>7D</button>
                        </div>
                    </div>
                    <div className="a-cb" style={{ height: '300px', position: 'relative', display: 'flex', alignItems: 'flex-end', gap: '4px', paddingTop: '2rem' }}>
                        {/* Mock Chart */}
                        {[40, 60, 30, 80, 50, 90, 70, 40, 60, 100, 85, 45, 60, 30, 20, 50, 70, 90, 40, 60, 30, 80].map((h, i) => (
                            <div key={i} style={{ flex: 1, height: `${h}%`, background: h > 85 ? 'var(--accent)' : 'var(--card2)', borderRadius: '4px 4px 0 0', position: 'relative' }}>
                                {h > 85 && <div style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', background: 'var(--ink)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.6rem', color: 'var(--accent)', border: '1px solid var(--accent)' }}>Peak</div>}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="a-cd">
                    <div className="a-ch">
                        <div className="a-ct">Event Stream</div>
                        <span className="a-sb-badge" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)' }}></div> Live</span>
                    </div>
                    <div className="a-cb" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '300px', overflowY: 'auto' }}>
                        <EventLog type="auth" msg="Admin login from 192.168.1.1" time="Just now" />
                        <EventLog type="db" msg="Automated backup completed" time="2 mins ago" />
                        <EventLog type="system" msg="API Rate limit scaled up" time="15 mins ago" />
                        <EventLog type="security" msg="Blocked 5 unauthorized requests" time="1 hour ago" />
                        <EventLog type="auth" msg="3 failed logins (Faculty ID 28)" time="2 hours ago" />
                        <EventLog type="system" msg="Service memory optimized" time="3 hours ago" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function MetricCard({ title, value, sub, icon, color }: any) {
    return (
        <div className="a-cd" style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{title}</div>
                <div style={{ color: color }}>{icon}</div>
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text)', fontFamily: "'Syne', sans-serif" }}>{value}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{sub}</div>
        </div>
    );
}

function EventLog({ type, msg, time }: any) {
    const icons: any = {
        auth: <Shield size={14} color="var(--sky)" />,
        db: <Database size={14} color="var(--teal)" />,
        system: <Server size={14} color="var(--dim)" />,
        security: <Shield size={14} color="var(--red)" />
    };
    
    return (
        <div style={{ display: 'flex', gap: '0.8rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.8rem' }}>
            <div style={{ marginTop: '2px' }}>{icons[type]}</div>
            <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text)', fontWeight: 500 }}>{msg}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--dim)', marginTop: '0.2rem' }}><Clock size={10} style={{ display: 'inline', marginRight: '3px' }}/>{time}</div>
            </div>
        </div>
    );
}
