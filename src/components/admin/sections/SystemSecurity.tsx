import React from 'react';
import { ShieldCheck, FileKey, Lock, EyeOff, AlertTriangle, Download, Palette, Settings } from 'lucide-react';

export function SecurityCenter() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Security Center</h1>
                <p>Threat monitoring, access control, and firewall rules.</p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div className="a-cd" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem 2rem' }}>
                    <div style={{ width: '160px', height: '160px', borderRadius: '50%', border: '8px solid var(--green)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: '0 0 40px rgba(16, 185, 129, 0.2)' }}>
                        <ShieldCheck size={40} color="var(--green)" style={{ marginBottom: '0.5rem' }}/>
                        <span style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text)', lineHeight: 1 }}>98</span>
                    </div>
                    <h3 style={{ fontSize: '1.2rem', color: 'var(--text)', fontWeight: 700 }}>System Secure</h3>
                    <p style={{ color: 'var(--dim)', fontSize: '0.85rem', textAlign: 'center', marginTop: '0.5rem' }}>No active threats detected. Firewall is enforcing strict rules.</p>
                </div>
                
                <div className="a-cd">
                    <div className="a-ch"><div className="a-ct">Access Controls & Locks</div></div>
                    <div className="a-cb" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        <SecurityToggle title="Force 2FA for Admins" desc="Require all administrator accounts to use two-factor authentication." on />
                        <SecurityToggle title="Strict IP Restrictions" desc="Only allow faculty login from whitelisted campus IPs." />
                        <SecurityToggle title="Auto-Lock Sessions" desc="Log out users after 30 minutes of inactivity." on />
                        <SecurityToggle title="Student Registration" desc="Allow new students to sign up." on />
                        
                        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                            <button className="a-btn a-btn-d"><Lock size={16}/> Lockdown System</button>
                            <span style={{ fontSize: '0.75rem', color: 'var(--dim)', marginLeft: '1rem' }}>Immediately terminates all active sessions except yours.</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function SecurityToggle({ title, desc, on }: any) {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
                <div style={{ fontWeight: 600, color: 'var(--text)', fontSize: '0.9rem' }}>{title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.2rem' }}>{desc}</div>
            </div>
            <div style={{ width: '44px', height: '24px', borderRadius: '12px', background: on ? 'var(--green)' : 'var(--border)', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '2px', left: on ? '22px' : '2px', transition: 'left 0.3s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}></div>
            </div>
        </div>
    );
}

export function ActivityLogs() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>System Activity Logs</h1>
                <p>Immutable audit trail of all platform events.</p>
            </div>
            <div className="a-fb">
                <input type="text" className="a-fsi" placeholder="Search logs..." />
                <select className="a-fs">
                    <option>All Events</option>
                    <option>Auth</option>
                    <option>Database</option>
                    <option>Security</option>
                </select>
                <button className="a-btn a-btn-g" style={{ marginLeft: 'auto' }}>Export Logs</button>
            </div>
            <div className="a-cd">
                <div className="a-tw">
                    <table>
                        <thead>
                            <tr>
                                <th>Timestamp</th>
                                <th>Event Type</th>
                                <th>User / IP</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>2023-10-24 14:32:01</td>
                                <td><span style={{ background: 'var(--card2)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 600 }}>AUTH_LOGIN</span></td>
                                <td>admin@hub.edu</td>
                                <td>Successful login via OTP</td>
                            </tr>
                            <tr>
                                <td style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>2023-10-24 14:28:44</td>
                                <td><span style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--red)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 600 }}>SECURITY_BLOCK</span></td>
                                <td>45.22.19.102</td>
                                <td>Brute force attempt blocked</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export function ExportCenter() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Export Center</h1>
                <p>Generate CSV and PDF reports for compliance and archiving.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                <div className="a-cd" style={{ padding: '2rem', textAlign: 'center' }}>
                    <Download size={32} color="var(--sky)" style={{ margin: '0 auto 1rem' }}/>
                    <h3 style={{ color: 'var(--text)', marginBottom: '0.5rem' }}>Full Database Dump</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--dim)', marginBottom: '1.5rem' }}>Export all projects, users, and reviews.</p>
                    <button className="a-btn a-btn-p">Start Export</button>
                </div>
                <div className="a-cd" style={{ padding: '2rem', textAlign: 'center' }}>
                    <Download size={32} color="var(--accent)" style={{ margin: '0 auto 1rem' }}/>
                    <h3 style={{ color: 'var(--text)', marginBottom: '0.5rem' }}>Final Evals (PDF)</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--dim)', marginBottom: '1.5rem' }}>Generates formatted PDF grade sheets.</p>
                    <button className="a-btn a-btn-p">Generate PDF</button>
                </div>
                <div className="a-cd" style={{ padding: '2rem', textAlign: 'center' }}>
                    <Download size={32} color="var(--green)" style={{ margin: '0 auto 1rem' }}/>
                    <h3 style={{ color: 'var(--text)', marginBottom: '0.5rem' }}>Student Roster (CSV)</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--dim)', marginBottom: '1.5rem' }}>Export student details for ERP integration.</p>
                    <button className="a-btn a-btn-p">Download CSV</button>
                </div>
            </div>
        </div>
    );
}

export function Branding() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Platform Branding</h1>
                <p>Customize the look and feel for your institution.</p>
            </div>
            <div className="a-cd" style={{ padding: '2rem', maxWidth: '600px' }}>
                <div className="a-fg">
                    <label>Institution Name</label>
                    <input type="text" defaultValue="ProjectHub University" />
                </div>
                <div className="a-fg">
                    <label>Primary Brand Color (Hex)</label>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <input type="text" defaultValue="#F59E0B" style={{ width: '150px' }}/>
                        <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#F59E0B', border: '2px solid var(--border)' }}></div>
                    </div>
                </div>
                <div className="a-fg">
                    <label>Logo Upload</label>
                    <div style={{ padding: '2rem', border: '2px dashed var(--border)', borderRadius: '12px', textAlign: 'center', cursor: 'pointer' }}>
                        <Palette size={24} color="var(--dim)" style={{ margin: '0 auto 0.5rem' }}/>
                        <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Drag and drop logo image here</div>
                    </div>
                </div>
                <button className="a-btn a-btn-p">Save Branding</button>
            </div>
        </div>
    );
}

export function SystemSettings() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Platform Settings</h1>
                <p>Core configuration and Danger Zone.</p>
            </div>
            
            <div className="a-cd" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem', color: 'var(--text)' }}>General Settings</h3>
                <div className="a-fg">
                    <label>Academic Year</label>
                    <select><option>2023 - 2024</option><option>2024 - 2025</option></select>
                </div>
                <div className="a-fg">
                    <label>Max Projects per Faculty</label>
                    <input type="number" defaultValue="8" />
                </div>
                <button className="a-btn a-btn-p">Update Settings</button>
            </div>

            <div className="a-cd" style={{ border: '1px solid var(--red)' }}>
                <div className="a-ch" style={{ background: 'rgba(239,68,68,0.05)', borderBottomColor: 'var(--red)' }}>
                    <div className="a-ct" style={{ color: 'var(--red)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><AlertTriangle size={18}/> Danger Zone</div>
                </div>
                <div className="a-cb" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontWeight: 600, color: 'var(--text)' }}>Archive Academic Year</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Moves all current projects to read-only archive.</div>
                        </div>
                        <button className="a-btn a-btn-g">Archive Now</button>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                        <div>
                            <div style={{ fontWeight: 600, color: 'var(--red)' }}>Factory Reset Platform</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Deletes ALL data. Irreversible!</div>
                        </div>
                        <button className="a-btn a-btn-d">Reset Platform</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
