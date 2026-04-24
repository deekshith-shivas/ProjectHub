import React from 'react';
import { ShieldAlert, Users, FolderKanban, Activity, AlertTriangle, ArrowRight, TrendingUp, ShieldCheck, FileCheck, BrainCircuit, Users2, Building2 } from 'lucide-react';

export function CommandCenter() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Command Center</h1>
                <p>Global oversight of ProjectHub ecosystem. All systems operational.</p>
            </div>

            {/* Alert Banner */}
            <div className="a-ab" style={{ background: 'var(--card2)', border: '1px solid rgba(239, 68, 68, 0.3)', borderLeft: '4px solid var(--red)', padding: '1rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', boxShadow: 'var(--sh-premium)' }}>
                <div style={{ background: 'var(--ink)', color: 'var(--red)', padding: '0.4rem', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                    <ShieldAlert size={20} />
                </div>
                <div>
                     <div style={{ fontWeight: 600, color: 'var(--red)', fontSize: '0.9rem' }}>System Alert: High Server Load</div>
                     <div style={{ color: 'var(--muted)', fontSize: '0.8rem', marginTop: '0.2rem' }}>Database query latency spike detected in 'Submissions' table. Engineering is currently monitoring.</div>
                </div>
                <button className="a-btn a-btn-g" style={{ marginLeft: 'auto' }}>View Logs</button>
            </div>

            {/* 8 KPI Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.2rem', marginBottom: '2rem' }}>
                <KpiCard icon={<Users />} title="Total Students" value="1,248" trend="+12% this month" color="var(--accent)" />
                <KpiCard icon={<BrainCircuit />} title="Active Projects" value="312" trend="+5 new today" color="var(--green)" />
                <KpiCard icon={<Users2 />} title="Faculty Members" value="48" trend="100% Assigned" color="var(--sky3)" />
                <KpiCard icon={<FolderKanban />} title="Pending Review" value="27" trend="3 aging > 48h" alert color="var(--red)" />
                
                <KpiCard icon={<Activity />} title="System Health" value="99.9%" trend="Uptime 34 days" color="var(--teal)" />
                <KpiCard icon={<ShieldCheck />} title="Security Score" value="A+" trend="0 active threats" color="var(--green)" />
                <KpiCard icon={<FileCheck />} title="Idea Approvals" value="89%" trend="Last 30 days" color="var(--accent)" />
                <KpiCard icon={<TrendingUp />} title="Monthly Submits" value="412" trend="+22% YoY" color="var(--sky)" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                {/* Department Health */}
                <div className="a-cd">
                    <div className="a-ch">
                        <div className="a-ct">Department Health Matrix</div>
                        <button className="a-btn a-btn-g">View Analytics</button>
                    </div>
                    <div className="a-cb">
                        <div className="a-tw">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Department</th>
                                        <th>Projects</th>
                                        <th>Avg Progress</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <DeptRow name="Computer Science" projects="124" progress="76%" status="Optimal" />
                                    <DeptRow name="Information Tech" projects="89" progress="42%" status="Lagging" alert />
                                    <DeptRow name="Data Science" projects="45" progress="88%" status="Excellent" />
                                    <DeptRow name="AI & Robotics" projects="54" progress="61%" status="Stable" />
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Live Activity Feed */}
                <div className="a-cd">
                    <div className="a-ch">
                        <div className="a-ct">Live Activity</div>
                    </div>
                    <div className="a-cb" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <ActivityItem icon={<FolderKanban />} title="New Submission" desc="Team 'Nexus' submitted phase 2" time="2 mins ago" />
                        <ActivityItem icon={<Users />} title="User Registration" desc="5 new students enrolled in BCA" time="15 mins ago" />
                        <ActivityItem icon={<FileCheck color="var(--green)" />} title="Project Approved" desc="Prof. Smith approved 'EcoTrack'" time="1 hour ago" />
                        <ActivityItem icon={<AlertTriangle color="var(--red)" />} title="Review Overdue" desc="Project 'AI Helper' pending for 7 days" time="3 hours ago" />
                        <button className="a-btn a-btn-g" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>View All Logs</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function KpiCard({ icon, title, value, trend, alert, color }: any) {
    return (
        <div className="a-cd" style={{ padding: '1.2rem', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: color }}>
                    {icon}
                </div>
                {alert && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--red)', animation: 'pulse 2s infinite' }}></div>}
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text)', fontFamily: "'Syne', sans-serif" }}>{value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600, marginTop: '0.2rem' }}>{title}</div>
            <div style={{ fontSize: '0.7rem', color: alert ? 'var(--red)' : 'var(--green)', marginTop: '0.8rem', fontWeight: 600 }}>{trend}</div>
        </div>
    );
}

function DeptRow({ name, projects, progress, status, alert }: any) {
    return (
        <tr>
            <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{ padding: '0.3rem', background: 'var(--card2)', borderRadius: '6px' }}><Building2 size={16} color="var(--dim)" /></div>
                    <span style={{ fontWeight: 600, color: 'var(--text)' }}>{name}</span>
                </div>
            </td>
            <td><span style={{ fontWeight: 600, color: 'var(--text)' }}>{projects}</span></td>
            <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ flex: 1, height: '6px', background: 'var(--card2)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: progress, background: alert ? 'var(--red)' : 'var(--accent)', borderRadius: '3px' }}></div>
                    </div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--muted)', width: '30px' }}>{progress}</span>
                </div>
            </td>
            <td>
                <span style={{ background: alert ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)', color: alert ? '#EF4444' : '#10B981', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700 }}>{status}</span>
            </td>
            <td>
                <button className="a-btn a-btn-g" style={{ padding: '0.3rem 0.6rem' }}><ArrowRight size={14} /></button>
            </td>
        </tr>
    );
}

function ActivityItem({ icon, title, desc, time }: any) {
    return (
        <div style={{ display: 'flex', gap: '0.8rem' }}>
            <div style={{ width: '35px', height: '35px', borderRadius: '10px', background: 'var(--card2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--dim)', flexShrink: 0 }}>
                {icon}
            </div>
            <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text)' }}>{title}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--muted)', marginTop: '0.1rem' }}>{desc}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--dim)', marginTop: '0.3rem' }}>{time}</div>
            </div>
        </div>
    );
}
