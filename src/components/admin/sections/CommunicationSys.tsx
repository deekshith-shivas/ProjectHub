import React from 'react';
import { BellRing, Megaphone, Mail, Send, History } from 'lucide-react';

export function NotificationsAdmin() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Push Notifications</h1>
                <p>Send direct alerts to users' dashboards.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem' }}>
                <div className="a-cd" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><BellRing size={20} color="var(--accent)"/> Compose Alert</h3>
                    
                    <div className="a-fg">
                        <label>Target Audience</label>
                        <select>
                            <option>All Users</option>
                            <option>All Students</option>
                            <option>All Faculty</option>
                            <option>Specific Department</option>
                            <option>Specific User (By ID)</option>
                        </select>
                    </div>

                    <div className="a-fg">
                        <label>Alert Title</label>
                        <input type="text" placeholder="e.g. System Maintenance Tomorrow" />
                    </div>

                    <div className="a-fg">
                        <label>Message Content</label>
                        <textarea placeholder="Write your alert message here..."></textarea>
                    </div>

                    <div className="a-fg">
                        <label>Priority</label>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer', fontWeight: 500 }}><input type="radio" name="prio" /> Normal</label>
                            <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer', fontWeight: 500, color: 'var(--accent)' }}><input type="radio" name="prio" /> High</label>
                            <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer', fontWeight: 500, color: 'var(--red)' }}><input type="radio" name="prio" /> Critical</label>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
                        <button className="a-btn a-btn-p"><Send size={16}/> Push Alert Now</button>
                    </div>
                </div>

                <div className="a-cd">
                    <div className="a-ch"><div className="a-ct">Recent Broadcasts</div></div>
                    <div className="a-cb" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[...Array(4)].map((_, i) => (
                            <div key={i} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.8rem' }}>
                                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>System Maintenance Complete</div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: '0.2rem' }}>Sent to: All Users • {i+1} days ago</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function AnnouncementsAdmin() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Announcements</h1>
                <p>Manage long-form news and billboard updates.</p>
            </div>
            
            <div className="a-fb">
                <button className="a-btn a-btn-p"><Megaphone size={16}/> New Announcement</button>
            </div>

            <div className="a-cd">
                <div className="a-tw">
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Published</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ fontWeight: 600 }}>Project Submission Phase 2 Opens</td>
                                <td>Admin Team</td>
                                <td>Oct 12, 2023</td>
                                <td><span style={{ color: 'var(--accent)', background: 'rgba(245, 158, 11, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '99px', fontSize: '0.7rem', fontWeight: 700 }}>Pinned</span></td>
                                <td>
                                    <button className="a-btn a-btn-g" style={{ padding: '0.3rem 0.6rem' }}>Edit</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export function EmailTemplates() {
    return (
        <div className="a-section">
             <div className="a-ph">
                <h1>Email Templates</h1>
                <p>Configure automated system emails.</p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>
                <div className="a-cd">
                    <div className="a-ch"><div className="a-ct">System Triggers</div></div>
                    <div className="a-cb" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ padding: '0.8rem', background: 'var(--accent)', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>Account Verification</div>
                        <div style={{ padding: '0.8rem', background: 'var(--card2)', color: 'var(--text)', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '0.85rem', border: '1px solid var(--border)' }}>Password Reset</div>
                        <div style={{ padding: '0.8rem', background: 'var(--card2)', color: 'var(--text)', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '0.85rem', border: '1px solid var(--border)' }}>Project Approved</div>
                        <div style={{ padding: '0.8rem', background: 'var(--card2)', color: 'var(--text)', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '0.85rem', border: '1px solid var(--border)' }}>Project Rejected</div>
                    </div>
                </div>
                <div className="a-cd" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <h3 style={{ color: 'var(--text)' }}>Edit: Account Verification</h3>
                        <button className="a-btn a-btn-p">Save Template</button>
                    </div>
                    <div className="a-fg">
                        <label>Subject Line</label>
                        <input type="text" defaultValue="Verify your ProjectHub Account" />
                    </div>
                    <div className="a-fg">
                        <label>Body (HTML Allowed)</label>
                        <textarea defaultValue="Hello {{user.name}},\n\nPlease click the button below to verify your account:\n\n<a href='{{verify_url}}' class='btn'>Verify Now</a>" style={{ height: '250px', fontFamily: 'monospace' }}></textarea>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--dim)' }}>
                        Available variables: <code>{'{{user.name}}'}</code>, <code>{'{{user.email}}'}</code>, <code>{'{{verify_url}}'}</code>
                    </div>
                </div>
            </div>
        </div>
    );
}
