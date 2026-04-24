import React from 'react';
import { Users, UserCircle, Settings, Mail, MoreVertical, BarChart2 } from 'lucide-react';

export function StudentsList() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Student Directory</h1>
                <p>Manage all registered students across departments.</p>
            </div>
            
            <div className="a-fb">
                <input type="text" className="a-fsi" placeholder="Search student name or ID..." />
                <select className="a-fs">
                    <option>All Departments</option>
                    <option>BCA</option>
                    <option>BSc IT</option>
                </select>
                <select className="a-fs">
                    <option>All Years</option>
                    <option>3rd Year</option>
                    <option>2nd Year</option>
                </select>
                <button className="a-btn a-btn-g" style={{ marginLeft: 'auto' }}>Export CSV</button>
            </div>

            <div className="a-cd">
                <div className="a-tw">
                    <table>
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Roll Number</th>
                                <th>Department</th>
                                <th>Project Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[1,2,3,4,5].map(i => (
                                <tr key={i}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                            <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--sky3))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.7rem', fontWeight: 700 }}>
                                                ST
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 600, color: 'var(--text)' }}>Student Name {i}</div>
                                                <div style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>student{i}@university.edu</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>BCA-202{i}-045</td>
                                    <td>BCA, 3rd Year</td>
                                    <td><span style={{ fontSize: '0.7rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--green)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 600 }}>Active - PRJ-102</span></td>
                                    <td>
                                        <button className="a-ib"><MoreVertical size={16}/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export function FacultyList() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Faculty Roster</h1>
                <p>Manage faculty members and their specializations.</p>
            </div>
            
            <div className="a-fb">
                <button className="a-btn a-btn-p">Add New Faculty</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {[1,2,3,4].map(i => (
                    <div key={i} className="a-cd" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'var(--card2)', border: '2px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                            <UserCircle size={40} color="var(--dim)" />
                        </div>
                        <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.2rem', color: 'var(--text)' }}>Dr. Faculty {i}</h3>
                        <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '1rem' }}>Machine Learning, AI</p>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
                            <span style={{ fontSize: '0.7rem', background: 'var(--ink)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>4 Active Projects</span>
                            <span style={{ fontSize: '0.7rem', background: 'var(--ink)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>12 Past</span>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="a-btn a-btn-g" style={{ flex: 1, justifyContent: 'center' }}><Mail size={16}/> Contact</button>
                            <button className="a-btn a-btn-g" style={{ flex: 1, justifyContent: 'center' }}><Settings size={16}/> Manage</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function WorkloadBalance() {
    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Workload Balance</h1>
                <p>Monitor and optimize faculty mentoring distribution.</p>
            </div>
            <div className="a-cd">
                <div className="a-cb" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {[
                        { name: "Dr. Smith", load: 95, projects: 8, max: 8 },
                        { name: "Prof. Alan", load: 60, projects: 5, max: 8 },
                        { name: "Dr. Rachel", load: 20, projects: 2, max: 8 },
                    ].map((f, i) => (
                        <div key={i}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontWeight: 600, color: 'var(--text)' }}>{f.name}</span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{f.projects} / {f.max} Projects</span>
                            </div>
                            <div style={{ height: '12px', background: 'var(--card2)', borderRadius: '6px', overflow: 'hidden' }}>
                                <div style={{ width: `${f.load}%`, height: '100%', background: f.load > 85 ? 'var(--red)' : f.load > 50 ? 'var(--accent)' : 'var(--green)' }}></div>
                            </div>
                            {f.load > 85 && <div style={{ fontSize: '0.7rem', color: 'var(--red)', marginTop: '0.3rem' }}>Overloaded - Suggest redistribution</div>}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function MentorshipMap() {
    return (
        <div className="a-section">
             <div className="a-ph">
                <h1>Mentorship Ecosystem</h1>
                <p>Overview of mentor-mentee interactions and engagement.</p>
            </div>
            {/* Implementation placeholder */}
            <div className="a-cd" style={{ padding: '3rem', textAlign: 'center', color: 'var(--dim)' }}>
                <BarChart2 size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                <h3>Mentorship Graph Visualization</h3>
                <p>Interactive D3 map will render here.</p>
            </div>
        </div>
    );
}
