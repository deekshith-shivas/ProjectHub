import React from 'react';
import { FolderKanban, CheckCircle, Clock, XCircle, AlertCircle, TrendingUp, Users } from 'lucide-react';

export function Submissions() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Pipeline & Submissions</h1>
                <p>Kanban view of all project proposals and document submissions.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem', minHeight: '600px' }}>
                <KanbanCol title="Submitted" icon={<FolderKanban size={16}/>} count={4} items={[
                    { id: 'P-120', name: 'Smart Cart', team: 'Nexus', time: '2h ago' },
                    { id: 'P-121', name: 'Health App', team: 'BioTech', time: '4h ago' }
                ]} color="var(--dim)" />
                <KanbanCol title="In Review" icon={<Clock size={16}/>} count={12} items={[
                    { id: 'P-118', name: 'AI Scanner', team: 'Vision', time: '1d ago' }
                ]} color="var(--sky)" />
                <KanbanCol title="Approved" icon={<CheckCircle size={16}/>} count={89} items={[]} color="var(--green)" />
                <KanbanCol title="Rejected" icon={<XCircle size={16}/>} count={14} items={[]} color="var(--red)" />
                <KanbanCol title="Resubmitted" icon={<AlertCircle size={16}/>} count={3} items={[]} color="var(--accent)" />
            </div>
        </div>
    );
}

function KanbanCol({ title, icon, count, items, color }: any) {
    return (
        <div style={{ background: 'var(--card2)', borderRadius: '12px', padding: '1rem', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: `2px solid ${color}`, paddingBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--text)', fontSize: '0.9rem' }}>
                    <div style={{ color }}>{icon}</div> {title}
                </div>
                <div style={{ background: 'var(--ink)', padding: '0.1rem 0.5rem', borderRadius: '99px', fontSize: '0.7rem', fontWeight: 700, color: 'var(--muted)' }}>{count}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {items.map((item: any, i: number) => (
                    <div key={i} className="a-cd" style={{ padding: '0.8rem', cursor: 'grab' }}>
                        <div style={{ fontSize: '0.65rem', color: 'var(--dim)', marginBottom: '0.2rem' }}>{item.id}</div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.4rem' }}>{item.name}</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', color: 'var(--muted)' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Users size={12}/> {item.team}</span>
                            <span>{item.time}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function ApprovalDesk() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Approval Desk</h1>
                <p>Priority queue for pending reviews.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem' }}>
                <div className="a-cd">
                    <div className="a-ch">
                        <div className="a-ct">Current Review: PRJ-402 "Echo AI"</div>
                    </div>
                    <div className="a-cb">
                        <div style={{ background: 'var(--ink)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)', marginBottom: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.4rem', fontFamily: "'Syne', sans-serif", color: 'var(--text)', marginBottom: '0.5rem' }}>Echo AI - Voice Assistant for Visually Impaired</h2>
                            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>This project aims to build an offline-capable AI voice assistant using customized NLP models tailored for accessibility...</p>
                            
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                                <div style={{ background: 'var(--card)', padding: '0.8rem', borderRadius: '8px', flex: 1, border: '1px solid var(--border)' }}>
                                    <div style={{ fontSize: '0.7rem', color: 'var(--dim)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>Tech Stack</div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Python, TensorFlow, React Native</div>
                                </div>
                                <div style={{ background: 'var(--card)', padding: '0.8rem', borderRadius: '8px', flex: 1, border: '1px solid var(--border)' }}>
                                    <div style={{ fontSize: '0.7rem', color: 'var(--dim)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>Team Size</div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>4 Members</div>
                                </div>
                            </div>
                        </div>

                        <div className="a-fg">
                            <label>Admin Remarks (Optional)</label>
                            <textarea placeholder="Add specific feedback or conditions for approval..."></textarea>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            <button className="a-btn a-btn-p" style={{ flex: 1, justifyContent: 'center' }}><CheckCircle size={18}/> Approve Project</button>
                            <button className="a-btn a-btn-d" style={{ flex: 1, justifyContent: 'center' }}><XCircle size={18}/> Reject</button>
                            <button className="a-btn a-btn-g" style={{ flex: 1, justifyContent: 'center' }}><AlertCircle size={18}/> Request Changes</button>
                        </div>
                    </div>
                </div>

                <div className="a-cd">
                    <div className="a-ch">
                        <div className="a-ct">Queue (7)</div>
                    </div>
                    <div className="a-cb" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        {[1,2,3,4].map(i => (
                            <div key={i} style={{ padding: '0.8rem', border: i===1 ? '1px solid var(--accent)' : '1px solid var(--border)', background: i===1 ? 'rgba(245, 158, 11, 0.05)' : 'var(--card2)', borderRadius: '8px', cursor: 'pointer' }}>
                                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text)' }}>Project Theta {i}</div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--dim)', display: 'flex', justifyContent: 'space-between', marginTop: '0.3rem' }}>
                                    <span>Team Apollo {i}</span>
                                    <span>2 hrs ago</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function AssignmentHub() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Faculty Assignment</h1>
                <p>Distribute and manage project guides.</p>
            </div>
            <div className="a-cd">
                <div className="a-ch">
                    <div className="a-ct">Unassigned Projects (12)</div>
                    <button className="a-btn a-btn-p">Auto-Assign Remaining</button>
                </div>
                <div className="a-cb">
                    <div className="a-tw">
                        <table>
                            <thead>
                                <tr>
                                    <th>Project ID</th>
                                    <th>Title</th>
                                    <th>Domain</th>
                                    <th>Recommended Faculty</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style={{ fontWeight: 600 }}>PRJ-882</td>
                                    <td>AI Healthcare</td>
                                    <td><span style={{ fontSize: '0.7rem', background: 'var(--card2)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Machine Learning</span></td>
                                    <td>
                                        <select className="a-fg" style={{ width: '200px', padding: '0.4rem', marginBottom: 0 }}>
                                            <option>Dr. Smith (ML Expert) - 2 slots left</option>
                                            <option>Dr. Alan (AI) - 1 slot left</option>
                                        </select>
                                    </td>
                                    <td><button className="a-btn a-btn-p" style={{ padding: '0.3rem 0.8rem' }}>Assign</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function ProjectAnalytics() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Project Analytics</h1>
                <p>Data insights and trend analysis.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div className="a-cd">
                    <div className="a-ch"><div className="a-ct">Submission Trends (Last 6 Months)</div></div>
                    <div className="a-cb" style={{ height: '250px', display: 'flex', alignItems: 'flex-end', gap: '1rem', paddingTop: '2rem' }}>
                        {/* Mock bar chart */}
                        {[30, 45, 25, 60, 85, 100].map((h, i) => (
                            <div key={i} style={{ flex: 1, height: `${h}%`, background: 'var(--accent)', borderRadius: '4px 4px 0 0', opacity: 0.8 }}></div>
                        ))}
                    </div>
                </div>
                <div className="a-cd">
                    <div className="a-ch"><div className="a-ct">Tech Stack Distribution</div></div>
                    <div className="a-cb" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span>React / Next.js</span><span>45%</span></div>
                            <div style={{ height: '8px', background: 'var(--card2)', borderRadius: '4px', overflow: 'hidden' }}><div style={{ width: '45%', height: '100%', background: 'var(--sky)' }}></div></div>
                        </div>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span>Python / ML</span><span>30%</span></div>
                            <div style={{ height: '8px', background: 'var(--card2)', borderRadius: '4px', overflow: 'hidden' }}><div style={{ width: '30%', height: '100%', background: 'var(--green)' }}></div></div>
                        </div>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span>IoT / Hardware</span><span>15%</span></div>
                            <div style={{ height: '8px', background: 'var(--card2)', borderRadius: '4px', overflow: 'hidden' }}><div style={{ width: '15%', height: '100%', background: 'var(--accent)' }}></div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
