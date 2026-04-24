import React, { useState } from 'react';
import { Search, FolderKanban, Users, FileText, ArrowRight } from 'lucide-react';

export function GlobalSearch() {
    const [query, setQuery] = useState('');
    const [tab, setTab] = useState('all');

    return (
        <div className="a-section">
            <div className="a-ph">
                <h1>Global Search</h1>
                <p>Deep scan across all projects, users, and documents</p>
            </div>

            {/* Search Input */}
            <div style={{ position: 'relative', marginBottom: '2rem' }}>
                <Search style={{ position: 'absolute', top: '50%', left: '1.5rem', transform: 'translateY(-50%)', color: 'var(--accent)' }} size={24} />
                <input 
                    type="text" 
                    placeholder="Search by ID, name, technology, or email..." 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={{ width: '100%', padding: '1.2rem 1.5rem 1.2rem 3.5rem', fontSize: '1.2rem', background: 'var(--card)', border: '2px solid var(--border)', borderRadius: '16px', color: 'var(--text)', outline: 'none', boxShadow: 'var(--sh-premium)' }}
                />
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                <Tabbtn active={tab === 'all'} label="Everything" count={24} onClick={() => setTab('all')} />
                <Tabbtn active={tab === 'projects'} label="Projects" count={12} onClick={() => setTab('projects')} />
                <Tabbtn active={tab === 'users'} label="Users" count={8} onClick={() => setTab('users')} />
                <Tabbtn active={tab === 'docs'} label="Documents" count={4} onClick={() => setTab('docs')} />
            </div>

            {/* Results */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <ResultItem icon={<FolderKanban />} type="Project" id="PRJ-8821" name="AI Healthcare Assistant" desc="React, Python, TensorFlow" status="In Review" />
                <ResultItem icon={<Users />} type="Student" id="STU-091" name="Alex Johnson" desc="BCA 3rd Year - alex@university.edu" />
                <ResultItem icon={<FolderKanban />} type="Project" id="PRJ-1104" name="Smart Traffic System" desc="IoT, C++, AWS" status="Approved" />
                <ResultItem icon={<FileText />} type="Document" id="DOC-32" name="Midterm Evaluation Guidelines" desc="PDF Document - uploaded 2 days ago" />
            </div>
        </div>
    );
}

function Tabbtn({ active, label, count, onClick }: any) {
    return (
        <button 
            onClick={onClick}
            style={{ padding: '0.5rem 1.2rem', borderRadius: '99px', border: 'none', background: active ? 'var(--accent)' : 'transparent', color: active ? '#fff' : 'var(--dim)', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s' }}
        >
            {label} <span style={{ background: active ? 'rgba(255,255,255,0.2)' : 'var(--card2)', padding: '0.1rem 0.4rem', borderRadius: '99px', marginLeft: '0.3rem', fontSize: '0.7rem' }}>{count}</span>
        </button>
    );
}

function ResultItem({ icon, type, id, name, desc, status }: any) {
    return (
        <div className="a-cd" style={{ padding: '1.2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', cursor: 'pointer' }}>
            <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: 'var(--card2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', flexShrink: 0 }}>
                {icon}
            </div>
            <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--dim)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{type}</span>
                    <span style={{ fontSize: '0.7rem', background: 'var(--ink)', padding: '0.1rem 0.4rem', borderRadius: '4px', color: 'var(--muted)' }}>{id}</span>
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)', fontFamily: "'Syne', sans-serif" }}>{name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.2rem' }}>{desc}</div>
            </div>
            {status && <div style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.3rem 0.8rem', borderRadius: '8px', background: status === 'Approved' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)', color: status === 'Approved' ? 'var(--green)' : 'var(--accent)' }}>{status}</div>}
            <ArrowRight size={20} color="var(--dim)" />
        </div>
    );
}
