import React from 'react';
import { Lightbulb, MessageSquare, Flag, Award, Calendar as CalIcon, Trophy, Plus, CheckCircle, XCircle, Pin } from 'lucide-react';

export function IdeaBoardAdmin() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Idea Board Moderation</h1>
                <p>Review and pin innovative project pitches from students.</p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="a-cd">
                    <div className="a-ch"><div className="a-ct">Pending Ideas</div></div>
                    <div className="a-cb" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[1,2,3].map(i => (
                            <div key={i} style={{ border: '1px solid var(--border)', padding: '1rem', borderRadius: '12px', background: 'var(--card2)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text)' }}>Sustainable Logistics Network</h3>
                                    <span style={{ fontSize: '0.7rem', color: 'var(--dim)' }}>2 hrs ago</span>
                                </div>
                                <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '1rem' }}>A proposed platform to match empty delivery trucks with local businesses to reduce carbon footprint...</p>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button className="a-btn a-btn-s" style={{ flex: 1, justifyContent: 'center' }}><CheckCircle size={14}/> Approve</button>
                                    <button className="a-btn a-btn-d" style={{ flex: 1, justifyContent: 'center' }}><XCircle size={14}/> Reject</button>
                                    <button className="a-btn a-btn-g" style={{ flex: 1, justifyContent: 'center' }}><Pin size={14}/> Pin & Approve</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="a-cd">
                    <div className="a-ch"><div className="a-ct">Pinned Topics</div></div>
                    <div className="a-cb" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ border: '1px solid var(--accent)', padding: '1rem', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.05)' }}>
                            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Lightbulb size={16}/> Gen-AI Code Assistants</h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text)', marginTop: '0.5rem' }}>Seeking teams to research and build highly specialized code assistants for the university curriculum.</p>
                            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                                <button className="a-btn a-btn-g" style={{ fontSize: '0.7rem', padding: '0.3rem 0.6rem' }}>Unpin</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function PeerReviewsAdmin() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Peer Review Governance</h1>
                <p>Manage cross-team evaluation and reported abuses.</p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.2rem', marginBottom: '2rem' }}>
                <div className="a-cd" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text)' }}>84%</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--dim)', marginTop: '0.5rem' }}>Review Completion Rate</div>
                </div>
                <div className="a-cd" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text)' }}>1,204</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--dim)', marginTop: '0.5rem' }}>Total Reviews Submitted</div>
                </div>
                <div className="a-cd" style={{ padding: '1.5rem', textAlign: 'center', borderColor: 'var(--red)' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--red)' }}>12</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--dim)', marginTop: '0.5rem' }}>Flagged / Reported</div>
                </div>
            </div>

            <div className="a-cd">
                <div className="a-ch"><div className="a-ct">Flagged Reviews Action Queue</div></div>
                <div className="a-cb">
                    <div className="a-tw">
                        <table>
                            <thead>
                                <tr>
                                    <th>Reviewer</th>
                                    <th>Target Project</th>
                                    <th>Reason</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Team Alpha</td>
                                    <td>Smart Cart (PRJ-120)</td>
                                    <td><span style={{ color: 'var(--red)', background: 'rgba(239, 68, 68, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem' }}>Inappropriate Language</span></td>
                                    <td>
                                        <button className="a-btn a-btn-g" style={{ padding: '0.3rem 0.6rem', fontSize: '0.7rem' }}>Review Details</button>
                                        <button className="a-btn a-btn-d" style={{ padding: '0.3rem 0.6rem', fontSize: '0.7rem', marginLeft: '0.5rem' }}>Delete</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function AchievementsAdmin() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Badges & Achievements</h1>
                <p>Create and distribute gamified academic milestones.</p>
            </div>
            
            <div className="a-fb">
                <button className="a-btn a-btn-p"><Plus size={16}/> Create New Badge</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.2rem' }}>
                <div className="a-cd" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '15px', background: 'linear-gradient(135deg, var(--accent), var(--sky3))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', margin: '0 auto 1rem' }}>
                        <Award size={30}/>
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)' }}>Innovation Pioneer</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.5rem', marginBottom: '1rem' }}>Awarded to top 5% of projects with novel tech stack.</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--dim)' }}>Awarded: 42</span>
                        <button className="a-btn a-btn-g" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }}>Edit</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function CalendarAdmin() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Academic Calendar</h1>
                <p>Global timeline for submissions, evals, and events.</p>
            </div>
            {/* Calendar UI Mockup */}
            <div className="a-cd" style={{ minHeight: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--dim)' }}>
                <div style={{ textAlign: 'center' }}>
                    <CalIcon size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }}/>
                    <h3>Full Calendar Grid View</h3>
                    <p>Integrates with institution's main calendar.</p>
                </div>
            </div>
        </div>
    );
}

export function LeaderboardAdmin() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Leaderboard Config</h1>
                <p>Adjust scoring weights and visibility.</p>
            </div>
            <div className="a-cd" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem', color: 'var(--text)' }}>Scoring Weights</h3>
                <div className="a-fg">
                    <label>Faculty Evaluation Weight (%)</label>
                    <input type="number" defaultValue="60" />
                </div>
                <div className="a-fg">
                    <label>Peer Review Weight (%)</label>
                    <input type="number" defaultValue="20" />
                </div>
                <div className="a-fg">
                    <label>Engagement/Idea Board Weight (%)</label>
                    <input type="number" defaultValue="20" />
                </div>
                <button className="a-btn a-btn-p" style={{ marginTop: '1rem' }}>Save Configuration</button>
            </div>
        </div>
    );
}
