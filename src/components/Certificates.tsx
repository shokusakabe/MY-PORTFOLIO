import React, { useState, useEffect } from 'react';
import './Certificates.css';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  institution?: string;
  issueDate: string;
  expiryDate: string;
  credentialId: string;
  category: string;
  status: string;
  recipient: string;
  skills: string[];
  signature: string;
  signerTitle?: string;
}

const DEFAULT_CERTIFICATES: Certificate[] = [
  {
    id: '1',
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    institution: 'Davao Del Norte State College',
    issueDate: '01 Dec 2025',
    expiryDate: 'Lifetime',
    credentialId: 'CISCO-CCNA-2025',
    category: 'Networking',
    status: 'Verified',
    recipient: 'Arthur Jhun General',
    skills: ['Network Switching', 'IP Routing', 'Wireless LAN', 'VLANs', 'STP', 'EtherChannel'],
    signature: 'Jonilyn Dabalos',
    signerTitle: 'Instructor\nDavao Del Norte State College'
  },
  {
    id: '2',
    title: 'Responsive Web Design Certification',
    issuer: 'freeCodeCamp',
    issueDate: '2025-10-14',
    expiryDate: 'Lifetime',
    credentialId: 'FCC-RWD-771',
    category: 'Web Dev',
    status: 'Verified',
    recipient: 'Arthur Jhun General',
    skills: ['HTML5', 'CSS3', 'Responsive Design', 'Flexbox/Grid', 'Web Accessibility'],
    signature: 'Quincy Larson',
    signerTitle: 'Founder, freeCodeCamp'
  },
  {
    id: '3',
    title: 'Introduction to Front-End Development',
    issuer: 'Meta / Coursera',
    issueDate: '2025-12-05',
    expiryDate: 'Lifetime',
    credentialId: 'META-FE-101',
    category: 'Web Dev',
    status: 'Verified',
    recipient: 'Arthur Jhun General',
    skills: ['React', 'HTML/CSS', 'UI/UX Fundamentals', 'Web Development Tools'],
    signature: 'Meta Staff Instructor',
    signerTitle: 'Lead Instructor, Meta'
  },
  {
    id: '4',
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    issueDate: '2026-02-28',
    expiryDate: 'Lifetime',
    credentialId: 'FCC-JS-882',
    category: 'Programming',
    status: 'Verified',
    recipient: 'Arthur Jhun General',
    skills: ['ES6', 'Object Oriented Programming', 'Basic Data Structures', 'Algorithms'],
    signature: 'Quincy Larson',
    signerTitle: 'Founder, freeCodeCamp'
  }
];

const Certificates: React.FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [activeTab, setActiveTab] = useState<'gallery' | 'verify' | 'admin'>('gallery');
  
  // Gallery search/filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Verification states
  const [verifyIdInput, setVerifyIdInput] = useState('');
  const [verificationResult, setVerificationResult] = useState<Certificate | null>(null);
  const [hasSearchedVerify, setHasSearchedVerify] = useState(false);

  // Modal state
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Admin Form state
  const [newCert, setNewCert] = useState({
    title: '',
    issuer: '',
    recipient: 'Arthur General',
    category: 'Web Dev',
    issueDate: new Date().toISOString().split('T')[0],
    credentialId: '',
    skillsString: '',
    signature: 'Authorized Registrar'
  });
  const [adminSuccess, setAdminSuccess] = useState(false);

  // Initial load
  useEffect(() => {
    const stored = localStorage.getItem('portfolio_certificates');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Certificate[];
        setCertificates([...DEFAULT_CERTIFICATES, ...parsed]);
      } catch (e) {
        setCertificates(DEFAULT_CERTIFICATES);
      }
    } else {
      setCertificates(DEFAULT_CERTIFICATES);
    }
  }, []);

  // Sync to local storage helper
  const saveNewCertificate = (cert: Certificate) => {
    const stored = localStorage.getItem('portfolio_certificates');
    let parsed: Certificate[] = [];
    if (stored) {
      try {
        parsed = JSON.parse(stored);
      } catch (e) {
        parsed = [];
      }
    }
    const updated = [...parsed, cert];
    localStorage.setItem('portfolio_certificates', JSON.stringify(updated));
    setCertificates([...DEFAULT_CERTIFICATES, ...updated]);
  };

  // Generate random Credential ID for admin
  const handleAutoGenerateId = () => {
    const prefix = newCert.issuer ? newCert.issuer.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4) : 'GEN';
    const rand = Math.floor(100 + Math.random() * 900);
    setNewCert(prev => ({
      ...prev,
      credentialId: `${prefix}-${rand}`
    }));
  };

  // Handle new certificate submission
  const handleIssueCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCert.title || !newCert.issuer || !newCert.credentialId) {
      alert('Please fill out all required fields.');
      return;
    }

    // Check duplicate
    const exists = certificates.some(
      c => c.credentialId.toLowerCase() === newCert.credentialId.toLowerCase()
    );
    if (exists) {
      alert('A certificate with this Credential ID already exists!');
      return;
    }

    const certToSave: Certificate = {
      id: Date.now().toString(),
      title: newCert.title,
      issuer: newCert.issuer,
      recipient: newCert.recipient,
      issueDate: newCert.issueDate,
      expiryDate: 'Lifetime',
      credentialId: newCert.credentialId,
      category: newCert.category,
      status: 'Verified',
      skills: newCert.skillsString.split(',').map(s => s.trim()).filter(s => s.length > 0),
      signature: newCert.signature
    };

    saveNewCertificate(certToSave);
    setAdminSuccess(true);
    
    // Reset form
    setNewCert({
      title: '',
      issuer: '',
      recipient: 'Arthur General',
      category: 'Web Dev',
      issueDate: new Date().toISOString().split('T')[0],
      credentialId: '',
      skillsString: '',
      signature: 'Authorized Registrar'
    });

    setTimeout(() => {
      setAdminSuccess(false);
      setActiveTab('gallery');
    }, 2000);
  };

  // Verification lookup
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearchedVerify(true);
    const found = certificates.find(
      c => c.credentialId.toLowerCase() === verifyIdInput.trim().toLowerCase()
    );
    setVerificationResult(found || null);
  };

  // Filter certificates
  const categories = ['All', 'Networking', 'Web Dev', 'Programming', 'Design'];
  const filteredCertificates = certificates.filter(cert => {
    const matchesCategory = selectedCategory === 'All' || cert.category === selectedCategory;
    const matchesSearch = 
      cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.credentialId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopyLink = (credId: string) => {
    navigator.clipboard.writeText(credId);
    setCopiedId(credId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="certificates section-padding" id="certificates">
      <div className="section-content">
        <div className="section-header text-center">
          <h2 className="section-title">CERTIFICATES & REGISTRY PLATFORM</h2>
          <p className="section-subtitle">
            Verify academic credentials, view achievements, or test-issue new completion records.
          </p>
        </div>

        {/* Platform Tabs Navigation */}
        <div className="platform-navigation">
          <button 
            className={`platform-tab ${activeTab === 'gallery' ? 'active' : ''}`}
            onClick={() => setActiveTab('gallery')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="9"></rect>
              <rect x="14" y="3" width="7" height="5"></rect>
              <rect x="14" y="12" width="7" height="9"></rect>
              <rect x="3" y="16" width="7" height="5"></rect>
            </svg>
            Credentials Gallery
          </button>
          <button 
            className={`platform-tab ${activeTab === 'verify' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('verify');
              setVerifyIdInput('');
              setVerificationResult(null);
              setHasSearchedVerify(false);
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            Verify Credential ID
          </button>
          <button 
            className={`platform-tab ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => setActiveTab('admin')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
            Admin Panel (Issuer)
          </button>
        </div>

        {/* ==================== 1. GALLERY TAB ==================== */}
        {activeTab === 'gallery' && (
          <div className="tab-pane fade-in">
            {/* Filter and Search Bar */}
            <div className="gallery-toolbar">
              <div className="search-box-wrapper">
                <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input 
                  type="text" 
                  placeholder="Search by title, issuer, or ID..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>

              <div className="filter-buttons">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Gallery Grid */}
            {filteredCertificates.length > 0 ? (
              <div className="certificates-grid">
                {filteredCertificates.map((cert) => (
                  <div className="cert-card" key={cert.id} onClick={() => setSelectedCert(cert)}>
                    <div className="cert-card-header">
                      <span className="cert-card-tag">{cert.category}</span>
                      <div className="cert-verified-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        {cert.status}
                      </div>
                    </div>
                    <div className="cert-card-body">
                      <div className="cert-card-issuer">{cert.issuer}</div>
                      <h3 className="cert-card-title">{cert.title}</h3>
                      <div className="cert-card-skills">
                        {cert.skills.slice(0, 3).map((skill, index) => (
                          <span key={index} className="skill-pill">{skill}</span>
                        ))}
                        {cert.skills.length > 3 && (
                          <span className="skill-pill-more">+{cert.skills.length - 3}</span>
                        )}
                      </div>
                    </div>
                    <div className="cert-card-footer">
                      <span className="cert-card-id">ID: {cert.credentialId}</span>
                      <button className="cert-card-btn">
                        VIEW CREDENTIAL
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="9" y1="15" x2="15" y2="15"></line>
                </svg>
                <p>No certificates found matching your criteria.</p>
              </div>
            )}
          </div>
        )}

        {/* ==================== 2. VERIFY TAB ==================== */}
        {activeTab === 'verify' && (
          <div className="tab-pane fade-in">
            <div className="verify-container">
              <div className="verify-card">
                <h3 className="verify-card-title">Secured Credential Verification</h3>
                <p className="verify-card-desc">
                  Enter a unique Credential ID to confirm the certificate details, candidate identity, and verification status.
                </p>
                <div className="verify-hint-chips">
                  {['CISCO-CCNA-2025', 'FCC-RWD-771', 'META-FE-101', 'FCC-JS-882'].map(id => (
                    <button key={id} className="hint-chip" onClick={() => setVerifyIdInput(id)}>{id}</button>
                  ))}
                </div>

                <form onSubmit={handleVerify} className="verify-form">
                  <div className="input-group">
                    <input
                      type="text"
                      placeholder="e.g., CISCO-CCNA-2025"
                      value={verifyIdInput}
                      onChange={(e) => setVerifyIdInput(e.target.value)}
                      className="verify-input"
                      required
                    />
                    <button type="submit" className="verify-submit-btn">
                      Verify Credential
                    </button>
                  </div>
                </form>

                {hasSearchedVerify && (
                  <div className="verify-result-wrapper fade-in">
                    {verificationResult ? (
                      <div className="verify-result success">
                        <div className="result-header">
                          <div className="status-badge verified">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            </svg>
                            Verified Credential
                          </div>
                          <span className="result-id">ID: {verificationResult.credentialId}</span>
                        </div>
                        
                        <div className="result-details">
                          <div className="detail-row">
                            <span className="detail-label">Recipient:</span>
                            <span className="detail-value highlight">{verificationResult.recipient}</span>
                          </div>
                          <div className="detail-row">
                            <span className="detail-label">Certification:</span>
                            <span className="detail-value">{verificationResult.title}</span>
                          </div>
                          <div className="detail-row">
                            <span className="detail-label">Issuing Org:</span>
                            <span className="detail-value">{verificationResult.issuer}</span>
                          </div>
                          <div className="detail-row">
                            <span className="detail-label">Issue Date:</span>
                            <span className="detail-value">{verificationResult.issueDate}</span>
                          </div>
                          <div className="detail-row">
                            <span className="detail-label">Validity:</span>
                            <span className="detail-value">Active (Lifetime)</span>
                          </div>
                        </div>

                        <button 
                          className="btn-primary view-cert-btn"
                          onClick={() => setSelectedCert(verificationResult)}
                        >
                          View Full Digital Certificate
                        </button>
                      </div>
                    ) : (
                      <div className="verify-result failure">
                        <div className="result-header">
                          <div className="status-badge invalid">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                            </svg>
                            Invalid Credential
                          </div>
                        </div>
                        <p className="invalid-text">
                          No certificate found matching ID <strong>"{verifyIdInput}"</strong>.
                        </p>
                        <p className="invalid-tip">
                          Ensure the ID exactly matches the code format, including any hyphens.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 3. ADMIN TAB ==================== */}
        {activeTab === 'admin' && (
          <div className="tab-pane fade-in">
            <div className="admin-container">
              <div className="admin-form-card">
                <h3 className="admin-card-title">Local Certificate Issuing Authority</h3>
                <p className="admin-card-desc">
                  Issue a new certificate. This saves to browser memory, which instantly adds it to the registry. Try verifying it afterward!
                </p>

                {adminSuccess ? (
                  <div className="success-toast fade-in">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    <h4>Certificate Issued Successfully!</h4>
                    <p>Updating local credential registry...</p>
                  </div>
                ) : (
                  <form onSubmit={handleIssueCert} className="admin-form">
                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor="recipient">Candidate Name</label>
                        <input
                          type="text"
                          id="recipient"
                          value={newCert.recipient}
                          onChange={(e) => setNewCert({...newCert, recipient: e.target.value})}
                          placeholder="e.g., Arthur General"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="title">Certification Title</label>
                        <input
                          type="text"
                          id="title"
                          value={newCert.title}
                          onChange={(e) => setNewCert({...newCert, title: e.target.value})}
                          placeholder="e.g., Learn React Certificate"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="issuer">Issuing Organization</label>
                        <input
                          type="text"
                          id="issuer"
                          value={newCert.issuer}
                          onChange={(e) => setNewCert({...newCert, issuer: e.target.value})}
                          placeholder="e.g., Codecademy, Scrimba"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <select
                          id="category"
                          value={newCert.category}
                          onChange={(e) => setNewCert({...newCert, category: e.target.value})}
                        >
                          <option value="Networking">Networking</option>
                          <option value="Web Dev">Web Dev</option>
                          <option value="Programming">Programming</option>
                          <option value="Design">Design</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label htmlFor="credentialId">
                          Credential ID 
                          <button 
                            type="button" 
                            className="btn-text-link"
                            onClick={handleAutoGenerateId}
                          >
                            (Auto-Generate)
                          </button>
                        </label>
                        <input
                          type="text"
                          id="credentialId"
                          value={newCert.credentialId}
                          onChange={(e) => setNewCert({...newCert, credentialId: e.target.value})}
                          placeholder="e.g., CODE-RCT-551"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="issueDate">Issue Date</label>
                        <input
                          type="date"
                          id="issueDate"
                          value={newCert.issueDate}
                          onChange={(e) => setNewCert({...newCert, issueDate: e.target.value})}
                          required
                        />
                      </div>

                      <div className="form-group span-2">
                        <label htmlFor="skillsString">Acquired Skills (comma-separated)</label>
                        <input
                          type="text"
                          id="skillsString"
                          value={newCert.skillsString}
                          onChange={(e) => setNewCert({...newCert, skillsString: e.target.value})}
                          placeholder="e.g., React Hooks, State Management, JSX, Routing"
                        />
                      </div>

                      <div className="form-group span-2">
                        <label htmlFor="signature">Authorized Signature Name</label>
                        <input
                          type="text"
                          id="signature"
                          value={newCert.signature}
                          onChange={(e) => setNewCert({...newCert, signature: e.target.value})}
                          placeholder="e.g., Zach Sims (Co-founder)"
                          required
                        />
                      </div>
                    </div>

                    <button type="submit" className="btn-primary issue-submit-btn">
                      Issue & Register Certificate
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================== CERTIFICATE MODAL VIEW ==================== */}
      {selectedCert && (
        <div className="cert-modal-overlay" onClick={() => setSelectedCert(null)}>
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setSelectedCert(null)} aria-label="Close modal">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* ── Certificate Paper — faithfully replicates Cisco NetAcad style ── */}
            <div className="certificate-paper-wrapper" id="printable-certificate">

              {/* Top-left: Issuer Logo/Brand */}
              <div className="cert-brand-header">
                {selectedCert.issuer === 'Cisco Networking Academy' ? (
                  <div className="cisco-logo">
                    <div className="cisco-bridges">
                      {[0,1,2,3,4,5,6].map(i => (
                        <div key={i} className="cisco-bridge" style={{ height: `${8 + Math.sin((i - 3) * 0.9) * 6}px` }}></div>
                      ))}
                    </div>
                    <div className="cisco-wordmark">
                      <span className="cisco-name">CISCO</span>
                      <span className="cisco-sub">Networking<br/>Academy</span>
                    </div>
                  </div>
                ) : (
                  <div className="generic-issuer-logo">
                    <span className="generic-issuer-name">{selectedCert.issuer}</span>
                  </div>
                )}
              </div>

              {/* Certificate body */}
              <div className="cert-paper-body">
                <p className="cert-awarded-to">This certificate is awarded to</p>

                <h2 className="cert-recipient-name">{selectedCert.recipient}</h2>

                <p className="cert-for-completing">for successfully completing</p>

                <h3 className="cert-course-title">{selectedCert.title}</h3>

                <p className="cert-offered-by">
                  offered by <strong>{selectedCert.institution || selectedCert.issuer}</strong>
                  {selectedCert.institution ? (
                    <><br/>through the {selectedCert.issuer} program.</>
                  ) : null}
                </p>
              </div>

              {/* Decorative divider */}
              <div className="cert-divider"></div>

              {/* Certificate footer: signer left, date right */}
              <div className="cert-paper-footer">
                <div className="cert-signer-block">
                  <div className="cert-signer-name">{selectedCert.signature}</div>
                  {selectedCert.signerTitle && selectedCert.signerTitle.split('\n').map((line, i) => (
                    <div key={i} className="cert-signer-title">{line}</div>
                  ))}
                </div>
                <div className="cert-date-block">
                  <div className="cert-date-value">{selectedCert.issueDate}</div>
                  <div className="cert-date-label">Completion Date</div>
                </div>
              </div>

              {/* Credential ID badge */}
              <div className="cert-credential-id-badge">
                Credential ID: <span className="cert-cred-id-val">{selectedCert.credentialId}</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="cert-modal-actions no-print">
              <button 
                className="btn-modal-action print-btn"
                onClick={handlePrint}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 6 2 18 2 18 9"></polyline>
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                  <rect x="6" y="14" width="12" height="8"></rect>
                </svg>
                Print / Save PDF
              </button>
              
              <button 
                className="btn-modal-action copy-btn"
                onClick={() => handleCopyLink(selectedCert.credentialId)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {copiedId === selectedCert.credentialId ? (
                    <polyline points="20 6 9 17 4 12"></polyline>
                  ) : (
                    <>
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </>
                  )}
                </svg>
                {copiedId === selectedCert.credentialId ? 'Copied ID!' : 'Copy Credential ID'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
