import React, { useState } from 'react';

// Mock PDF data - replace with real PDFs when you have them
const mockIssues = [
  {
    id: 1,
    number: 3,
    title: "DIGITAL DECAY",
    date: "MARCH 2024",
    description: "Exploring the intersection of technology and entropy",
    pages: 24
  },
  {
    id: 2,
    number: 2,
    title: "CONCRETE DREAMS",
    date: "FEBRUARY 2024",
    description: "Urban landscapes through a rebellious lens",
    pages: 32
  },
  {
    id: 3,
    number: 1,
    title: "REVOLUTION STARTS HERE",
    date: "JANUARY 2024",
    description: "The inaugural issue. Where it all began.",
    pages: 28
  }
];

const galleryItems = [
  { id: 1, title: "CHAOS THEORY", artist: "ANONYMOUS", category: "PHOTOGRAPHY" },
  { id: 2, title: "URBAN DECAY", artist: "J. DOE", category: "PHOTOGRAPHY" },
  { id: 3, title: "BROKEN SYMMETRY", artist: "REBEL ARTIST", category: "DIGITAL ART" },
  { id: 4, title: "VOID", artist: "UNKNOWN", category: "ILLUSTRATION" },
  { id: 5, title: "GLITCH SOUL", artist: "TECH.NOIR", category: "DIGITAL ART" },
  { id: 6, title: "AFTERMATH", artist: "STREET POET", category: "PHOTOGRAPHY" }
];

export default function LameMagazine() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState('ALL');
  const [selectedGalleryItem, setSelectedGalleryItem] = useState(null);

  const filteredGallery = galleryFilter === 'ALL' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === galleryFilter);

  return (
    <div style={styles.app}>
      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.logo} onClick={() => { setCurrentPage('home'); setSelectedIssue(null); }}>
          <div style={styles.glitchText} data-text="THE LAME">THE LAME</div>
          <div style={styles.subtitle}>MAGAZINE</div>
        </div>
        <div style={styles.navLinks}>
          {['HOME', 'ARCHIVE', 'ABOUT', 'GALLERY'].map(page => (
            <button
              key={page}
              onClick={() => { setCurrentPage(page.toLowerCase()); setSelectedIssue(null); }}
              style={{
                ...styles.navButton,
                ...(currentPage === page.toLowerCase() ? styles.navButtonActive : {})
              }}
            >
              {page}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main style={styles.content}>
        {selectedIssue ? (
          <PDFViewer issue={selectedIssue} onClose={() => setSelectedIssue(null)} />
        ) : currentPage === 'home' ? (
          <HomePage onSelectIssue={setSelectedIssue} />
        ) : currentPage === 'archive' ? (
          <ArchivePage onSelectIssue={setSelectedIssue} />
        ) : currentPage === 'about' ? (
          <AboutPage />
        ) : (
          <GalleryPage 
            filter={galleryFilter}
            setFilter={setGalleryFilter}
            filteredItems={filteredGallery}
            selectedItem={selectedGalleryItem}
            setSelectedItem={setSelectedGalleryItem}
          />
        )}
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2024 THE LAME MAGAZINE — DEFY THE ORDINARY</p>
      </footer>

      <style>{keyframes}</style>
    </div>
  );
}

function HomePage({ onSelectIssue }) {
  const latestIssue = mockIssues[0];

  return (
    <div style={styles.home}>
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>
          <div style={styles.glitchLg} data-text="DEFY">DEFY</div>
          <div style={styles.glitchLg} data-text="CONFORM">CONFORM</div>
          <div style={styles.glitchLg} data-text="CREATE">CREATE</div>
        </h1>
        <p style={styles.tagline}>Where art meets rebellion. Weekly doses of unconventional creativity.</p>
      </section>

      <section style={styles.latestIssue}>
        <h2 style={styles.sectionTitle}>LATEST ISSUE</h2>
        <div style={styles.issueCardFeatured} onClick={() => onSelectIssue(latestIssue)}>
          <div style={styles.issueCover}>
            <div style={styles.coverPlaceholder}>
              ISSUE #{latestIssue.number}
            </div>
          </div>
          <div style={styles.issueInfo}>
            <h3 style={styles.issueTitle}>{latestIssue.title}</h3>
            <p style={styles.issueDate}>{latestIssue.date}</p>
            <p style={styles.issueDesc}>{latestIssue.description}</p>
            <button style={styles.readBtn}>READ NOW →</button>
          </div>
        </div>
      </section>

      <section style={styles.manifesto}>
        <blockquote style={styles.quote}>
          "We don't follow trends.<br/>
          We don't chase perfection.<br/>
          We create chaos and call it art."
        </blockquote>
      </section>
    </div>
  );
}

function ArchivePage({ onSelectIssue }) {
  return (
    <div style={styles.archivePage}>
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>
          <div style={styles.glitchText} data-text="ARCHIVE">ARCHIVE</div>
        </h1>
        <p style={styles.pageSubtitle}>EVERY ISSUE, EVERY REBELLION</p>
      </div>

      <div style={styles.stats}>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>{mockIssues.length}</span>
          <span style={styles.statLabel}>ISSUES PUBLISHED</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>∞</span>
          <span style={styles.statLabel}>RULES BROKEN</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>0</span>
          <span style={styles.statLabel}>REGRETS</span>
        </div>
      </div>

      <div style={styles.archiveGrid}>
        {mockIssues.map(issue => (
          <div key={issue.id} style={styles.archiveItem} onClick={() => onSelectIssue(issue)}>
            <div style={styles.archiveCover}>
              <div style={styles.archiveCoverPlaceholder}>
                <span style={styles.issueNum}>#{issue.number}</span>
              </div>
              <div style={styles.coverOverlay}>
                <span style={styles.readIcon}>READ →</span>
              </div>
            </div>
            <div style={styles.archiveInfo}>
              <h3 style={styles.archiveTitle}>{issue.title}</h3>
              <p style={styles.archiveDate}>{issue.date}</p>
              <p style={styles.archiveDesc}>{issue.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div style={styles.aboutPage}>
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>
          <div style={styles.glitchText} data-text="ABOUT">ABOUT</div>
        </h1>
        <p style={styles.pageSubtitle}>THE LAME MAGAZINE</p>
      </div>

      <div style={styles.aboutContent}>
        <section style={styles.aboutSection}>
          <h2 style={styles.aboutH2}>WHAT WE ARE</h2>
          <p style={styles.aboutP}>
            The Lame Magazine is not your typical publication. We're a weekly rebellion against 
            the mundane, a sanctuary for the misunderstood, and a platform for those who refuse 
            to color inside the lines.
          </p>
          <p style={styles.aboutP}>
            Born from frustration with cookie-cutter content and sanitized creativity, we celebrate 
            the weird, the raw, and the uncomfortable. If it makes you think twice, it belongs here.
          </p>
        </section>

        <section style={styles.aboutSection}>
          <h2 style={styles.aboutH2}>OUR MISSION</h2>
          <div style={styles.missionPoints}>
            {[
              { icon: '▲', text: 'Challenge conventional storytelling and visual narratives' },
              { icon: '■', text: "Amplify voices that don't fit into mainstream boxes" },
              { icon: '●', text: 'Create a space where experimental art thrives' },
              { icon: '◆', text: 'Prove that "lame" is the new cool' }
            ].map((item, i) => (
              <div key={i} style={styles.missionItem}>
                <span style={styles.missionIcon}>{item.icon}</span>
                <p style={styles.missionText}>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={styles.manifestoSection}>
          <h2 style={styles.aboutH2}>THE MANIFESTO</h2>
          <div style={styles.manifestoBox}>
            <p style={styles.manifestoP}>We don't apologize for being different.</p>
            <p style={styles.manifestoP}>We don't seek approval from gatekeepers.</p>
            <p style={styles.manifestoP}>We don't water down our vision for mass appeal.</p>
            <p style={styles.manifestoP}>We create. We disrupt. We exist.</p>
            <p style={{...styles.manifestoP, ...styles.signature}}>— THE LAME</p>
          </div>
        </section>
      </div>
    </div>
  );
}

function GalleryPage({ filter, setFilter, filteredItems, selectedItem, setSelectedItem }) {
  const categories = ['ALL', 'PHOTOGRAPHY', 'DIGITAL ART', 'ILLUSTRATION'];

  return (
    <div style={styles.galleryPage}>
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>
          <div style={styles.glitchText} data-text="GALLERY">GALLERY</div>
        </h1>
        <p style={styles.pageSubtitle}>VISUAL REBELLION</p>
      </div>

      <div style={styles.galleryFilters}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              ...styles.filterBtn,
              ...(filter === cat ? styles.filterBtnActive : {})
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={styles.galleryGrid}>
        {filteredItems.map(item => (
          <div key={item.id} style={styles.galleryItem} onClick={() => setSelectedItem(item)}>
            <div style={styles.galleryImageContainer}>
              <div style={styles.galleryPlaceholder}>
                <span style={styles.placeholderIcon}>◆</span>
                <p style={styles.placeholderText}>{item.category}</p>
              </div>
            </div>
            <div style={styles.galleryItemInfo}>
              <h3 style={styles.galleryItemTitle}>{item.title}</h3>
              <p style={styles.artist}>BY {item.artist}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div style={styles.lightbox} onClick={() => setSelectedItem(null)}>
          <div style={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button style={styles.lightboxClose} onClick={() => setSelectedItem(null)}>✕</button>
            <div style={styles.lightboxImage}>
              <div style={styles.galleryPlaceholderLarge}>
                <span style={styles.placeholderIcon}>◆</span>
                <p style={styles.placeholderText}>{selectedItem.category}</p>
              </div>
            </div>
            <div style={styles.lightboxInfo}>
              <h2 style={styles.lightboxTitle}>{selectedItem.title}</h2>
              <p style={styles.lightboxArtist}>BY {selectedItem.artist}</p>
              <span style={styles.categoryTag}>{selectedItem.category}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PDFViewer({ issue, onClose }) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = issue.pages || 24;

  return (
    <div style={styles.pdfViewer}>
      <div style={styles.pdfHeader}>
        <button style={styles.closeBtn} onClick={onClose}>✕ CLOSE</button>
        <div style={styles.pageInfo}>
          PAGE {currentPage} / {totalPages}
        </div>
      </div>

      <div style={styles.pdfContainer}>
        <button 
          style={{...styles.navBtnPdf, ...(currentPage <= 1 ? styles.navBtnDisabled : {})}}
          onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
          disabled={currentPage <= 1}
        >
          ‹
        </button>

        <div style={styles.pdfBook}>
          <div style={styles.pdfPage}>
            <div style={styles.pdfPlaceholder}>
              <h2 style={styles.pdfIssueTitle}>{issue.title}</h2>
              <p style={styles.pdfPageNum}>Page {currentPage}</p>
              <p style={styles.pdfNote}>
                This is a demo viewer. In production, your actual PDF content would display here.
                <br/><br/>
                Upload PDFs to your project and they'll render using react-pdf library.
              </p>
            </div>
          </div>
        </div>

        <button 
          style={{...styles.navBtnPdf, ...(currentPage >= totalPages ? styles.navBtnDisabled : {})}}
          onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
          disabled={currentPage >= totalPages}
        >
          ›
        </button>
      </div>

      <div style={styles.pdfControls}>
        <button 
          style={{...styles.pdfControlBtn, ...(currentPage <= 1 ? styles.pdfControlBtnDisabled : {})}}
          onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
          disabled={currentPage <= 1}
        >
          ← PREVIOUS
        </button>
        <input 
          type="number" 
          min="1" 
          max={totalPages}
          value={currentPage}
          onChange={(e) => {
            const page = parseInt(e.target.value);
            if (page >= 1 && page <= totalPages) {
              setCurrentPage(page);
            }
          }}
          style={styles.pageInput}
        />
        <button 
          style={{...styles.pdfControlBtn, ...(currentPage >= totalPages ? styles.pdfControlBtnDisabled : {})}}
          onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
          disabled={currentPage >= totalPages}
        >
          NEXT →
        </button>
      </div>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: "'Courier New', monospace",
    backgroundColor: '#0a0a0a',
    color: '#ffffff',
  },
  nav: {
    position: 'fixed',
    top: 0,
    width: '100%',
    background: 'rgba(10, 10, 10, 0.95)',
    backdropFilter: 'blur(10px)',
    borderBottom: '2px solid #ff0044',
    padding: '1.5rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1000,
  },
  logo: {
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem',
  },
  glitchText: {
    fontSize: '2rem',
    fontWeight: 'bold',
    position: 'relative',
    color: '#ffffff',
    letterSpacing: '0.3rem',
    animation: 'glitch 3s infinite',
  },
  subtitle: {
    fontSize: '0.8rem',
    letterSpacing: '0.5rem',
    color: '#888888',
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
    flexWrap: 'wrap',
  },
  navButton: {
    background: 'none',
    border: 'none',
    color: '#ffffff',
    fontFamily: "'Courier New', monospace",
    fontSize: '0.9rem',
    letterSpacing: '0.2rem',
    cursor: 'pointer',
    padding: '0.5rem 1rem',
    position: 'relative',
    transition: 'all 0.3s ease',
  },
  navButtonActive: {
    color: '#ff0044',
  },
  content: {
    marginTop: '100px',
    flex: 1,
    padding: '2rem',
  },
  footer: {
    background: '#050505',
    borderTop: '2px solid #ff0044',
    padding: '2rem',
    textAlign: 'center',
    color: '#888888',
    letterSpacing: '0.2rem',
    fontSize: '0.9rem',
  },
  
  // Home Page
  home: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  hero: {
    textAlign: 'center',
    padding: '4rem 2rem',
    borderBottom: '1px solid #222222',
    marginBottom: '3rem',
  },
  heroTitle: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginBottom: '2rem',
  },
  glitchLg: {
    fontSize: '4rem',
    fontWeight: 'bold',
    position: 'relative',
    letterSpacing: '0.5rem',
    animation: 'glitch 2.5s infinite',
  },
  tagline: {
    fontSize: '1.2rem',
    color: '#888888',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: 1.8,
  },
  latestIssue: {
    marginBottom: '4rem',
  },
  sectionTitle: {
    fontSize: '2rem',
    letterSpacing: '0.3rem',
    marginBottom: '2rem',
    color: '#ff0044',
    borderLeft: '4px solid #ff0044',
    paddingLeft: '1rem',
  },
  issueCardFeatured: {
    background: '#050505',
    border: '2px solid #222222',
    padding: '2rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  },
  issueCover: {
    flexShrink: 0,
  },
  coverPlaceholder: {
    width: '200px',
    height: '280px',
    background: 'linear-gradient(135deg, #ff0044, #00ffff)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    fontWeight: 'bold',
    letterSpacing: '0.2rem',
    border: '3px solid #ffffff',
  },
  issueInfo: {
    flex: 1,
  },
  issueTitle: {
    fontSize: '1.8rem',
    marginBottom: '1rem',
    letterSpacing: '0.2rem',
  },
  issueDate: {
    color: '#ff0044',
    marginBottom: '1rem',
    letterSpacing: '0.2rem',
  },
  issueDesc: {
    color: '#888888',
    marginBottom: '1.5rem',
    lineHeight: 1.6,
  },
  readBtn: {
    background: '#ff0044',
    color: '#ffffff',
    border: 'none',
    padding: '1rem 2rem',
    fontFamily: "'Courier New', monospace",
    fontSize: '1rem',
    letterSpacing: '0.2rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  manifesto: {
    textAlign: 'center',
    padding: '4rem 2rem',
    borderTop: '1px solid #222222',
  },
  quote: {
    fontSize: '1.5rem',
    fontStyle: 'italic',
    lineHeight: 2,
    color: '#888888',
    maxWidth: '800px',
    margin: '0 auto',
  },

  // Archive Page
  archivePage: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  pageHeader: {
    textAlign: 'center',
    padding: '3rem 0 4rem',
    borderBottom: '2px solid #ff0044',
    marginBottom: '3rem',
  },
  pageTitle: {
    fontSize: '4rem',
    marginBottom: '1rem',
  },
  pageSubtitle: {
    fontSize: '1.2rem',
    letterSpacing: '0.5rem',
    color: '#888888',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginBottom: '4rem',
  },
  statItem: {
    background: '#050505',
    border: '2px solid #222222',
    padding: '2rem',
    textAlign: 'center',
    transition: 'all 0.3s ease',
  },
  statNumber: {
    display: 'block',
    fontSize: '4rem',
    fontWeight: 'bold',
    color: '#ff0044',
    marginBottom: '0.5rem',
  },
  statLabel: {
    display: 'block',
    fontSize: '0.9rem',
    letterSpacing: '0.2rem',
    color: '#888888',
  },
  archiveGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '3rem',
  },
  archiveItem: {
    background: '#050505',
    border: '2px solid #222222',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  archiveCover: {
    position: 'relative',
    width: '100%',
    height: '450px',
    overflow: 'hidden',
  },
  archiveCoverPlaceholder: {
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, #ff0044, #00ffff)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  issueNum: {
    fontSize: '5rem',
    fontWeight: 'bold',
    letterSpacing: '0.2rem',
    color: '#ffffff',
    textShadow: '3px 3px 0 rgba(0, 0, 0, 0.5)',
  },
  coverOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  readIcon: {
    fontSize: '2rem',
    color: '#ff0044',
    letterSpacing: '0.3rem',
    fontWeight: 'bold',
  },
  archiveInfo: {
    padding: '2rem',
  },
  archiveTitle: {
    fontSize: '1.5rem',
    letterSpacing: '0.2rem',
    marginBottom: '0.5rem',
  },
  archiveDate: {
    fontSize: '0.9rem',
    color: '#ff0044',
    letterSpacing: '0.2rem',
    marginBottom: '1rem',
  },
  archiveDesc: {
    fontSize: '1rem',
    color: '#888888',
    lineHeight: 1.6,
  },

  // About Page
  aboutPage: {
    maxWidth: '1000px',
    margin: '0 auto',
  },
  aboutContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4rem',
  },
  aboutSection: {
    marginBottom: '2rem',
  },
  aboutH2: {
    fontSize: '2rem',
    letterSpacing: '0.3rem',
    color: '#ff0044',
    marginBottom: '1.5rem',
    borderLeft: '4px solid #ff0044',
    paddingLeft: '1rem',
  },
  aboutP: {
    fontSize: '1.1rem',
    lineHeight: 1.8,
    color: '#888888',
    marginBottom: '1rem',
  },
  missionPoints: {
    display: 'grid',
    gap: '2rem',
    marginTop: '2rem',
  },
  missionItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1.5rem',
    padding: '1.5rem',
    background: '#050505',
    border: '1px solid #222222',
    transition: 'all 0.3s ease',
  },
  missionIcon: {
    fontSize: '2rem',
    color: '#ff0044',
    flexShrink: 0,
  },
  missionText: {
    margin: 0,
    fontSize: '1rem',
    color: '#888888',
  },
  manifestoSection: {
    background: '#050505',
    padding: '3rem',
    border: '2px solid #ff0044',
  },
  manifestoBox: {
    background: '#0a0a0a',
    padding: '2rem',
    borderLeft: '4px solid #00ffff',
  },
  manifestoP: {
    fontSize: '1.3rem',
    fontStyle: 'italic',
    color: '#ffffff',
    marginBottom: '1rem',
    letterSpacing: '0.1rem',
  },
  signature: {
    textAlign: 'right',
    color: '#ff0044',
    fontWeight: 'bold',
    marginTop: '2rem',
  },

  // Gallery Page
  galleryPage: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  galleryFilters: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginBottom: '3rem',
    flexWrap: 'wrap',
  },
  filterBtn: {
    background: 'none',
    border: '2px solid #222222',
    color: '#888888',
    padding: '0.75rem 2rem',
    fontFamily: "'Courier New', monospace",
    fontSize: '0.9rem',
    letterSpacing: '0.2rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  filterBtnActive: {
    background: '#ff0044',
    borderColor: '#ff0044',
    color: '#ffffff',
  },
  galleryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
  },
  galleryItem: {
    background: '#050505',
    border: '2px solid #222222',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  galleryImageContainer: {
    width: '100%',
    height: '300px',
    overflow: 'hidden',
    background: '#0a0a0a',
  },
  galleryPlaceholder: {
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, rgba(255, 0, 68, 0.2), rgba(0, 255, 255, 0.2))',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
  },
  placeholderIcon: {
    fontSize: '4rem',
    color: '#ff0044',
  },
  placeholderText: {
    fontSize: '0.9rem',
    letterSpacing: '0.2rem',
    color: '#888888',
  },
  galleryItemInfo: {
    padding: '1.5rem',
  },
  galleryItemTitle: {
    fontSize: '1.2rem',
    letterSpacing: '0.1rem',
    marginBottom: '0.5rem',
  },
  artist: {
    fontSize: '0.9rem',
    color: '#888888',
    letterSpacing: '0.1rem',
  },
  lightbox: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'rgba(0, 0, 0, 0.95)',
    zIndex: 3000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
  },
  lightboxContent: {
    maxWidth: '1200px',
    width: '100%',
    background: '#050505',
    border: '2px solid #ff0044',
    position: 'relative',
    display: 'flex',
    gap: '2rem',
    padding: '2rem',
  },
  lightboxClose: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    background: 'none',
    border: '2px solid #ffffff',
    color: '#ffffff',
    fontSize: '1.5rem',
    width: '40px',
    height: '40px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    zIndex: 10,
  },
  lightboxImage: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  galleryPlaceholderLarge: {
    minHeight: '500px',
    width: '100%',
    background: 'linear-gradient(135deg, rgba(255, 0, 68, 0.2), rgba(0, 255, 255, 0.2))',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
  },
  lightboxInfo: {
    flex: '0 0 300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  lightboxTitle: {
    fontSize: '2rem',
    letterSpacing: '0.2rem',
    color: '#ff0044',
  },
  lightboxArtist: {
    fontSize: '1.1rem',
    color: '#888888',
    letterSpacing: '0.1rem',
  },
  categoryTag: {
    display: 'inline-block',
    background: '#ff0044',
    color: '#ffffff',
    padding: '0.5rem 1rem',
    fontSize: '0.8rem',
    letterSpacing: '0.2rem',
    marginTop: '1rem',
  },

  // PDF Viewer
  pdfViewer: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'rgba(0, 0, 0, 0.98)',
    zIndex: 2000,
    display: 'flex',
    flexDirection: 'column',
  },
  pdfHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem 2rem',
    background: 'rgba(10, 10, 10, 0.95)',
    borderBottom: '2px solid #ff0044',
  },
  closeBtn: {
    background: 'none',
    border: '2px solid #ffffff',
    color: '#ffffff',
    padding: '0.75rem 1.5rem',
    fontFamily: "'Courier New', monospace",
    fontSize: '1rem',
    letterSpacing: '0.2rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  pageInfo: {
    fontSize: '1.2rem',
    letterSpacing: '0.2rem',
    color: '#888888',
  },
  pdfContainer: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2rem',
    padding: '2rem',
    overflow: 'auto',
  },
  pdfBook: {
    boxShadow: '0 20px 60px rgba(255, 0, 68, 0.3)',
    background: '#fff',
    maxWidth: '900px',
    width: '100%',
  },
  pdfPage: {
    width: '100%',
    minHeight: '600px',
  },
  pdfPlaceholder: {
    width: '100%',
    height: '100%',
    minHeight: '600px',
    background: '#ffffff',
    color: '#000000',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3rem',
    textAlign: 'center',
  },
  pdfIssueTitle: {
    fontSize: '2.5rem',
    marginBottom: '2rem',
    color: '#ff0044',
  },
  pdfPageNum: {
    fontSize: '1.5rem',
    marginBottom: '2rem',
    color: '#000000',
  },
  pdfNote: {
    fontSize: '1rem',
    lineHeight: 1.6,
    color: '#666666',
    maxWidth: '500px',
  },
  navBtnPdf: {
    background: 'rgba(255, 0, 68, 0.2)',
    border: '2px solid #ff0044',
    color: '#ffffff',
    fontSize: '3rem',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  navBtnDisabled: {
    opacity: 0.3,
    cursor: 'not-allowed',
  },
  pdfControls: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '2rem',
    padding: '1.5rem',
    background: 'rgba(10, 10, 10, 0.95)',
    borderTop: '2px solid #ff0044',
  },
  pdfControlBtn: {
    background: 'none',
    border: '2px solid #ffffff',
    color: '#ffffff',
    padding: '0.75rem 1.5rem',
    fontFamily: "'Courier New', monospace",
    fontSize: '1rem',
    letterSpacing: '0.2rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  pdfControlBtnDisabled: {
    opacity: 0.3,
    cursor: 'not-allowed',
  },
  pageInput: {
    width: '80px',
    padding: '0.75rem',
    background: '#050505',
    border: '2px solid #222222',
    color: '#ffffff',
    fontFamily: "'Courier New', monospace",
    fontSize: '1rem',
    textAlign: 'center',
    letterSpacing: '0.1rem',
  },
};

const keyframes = `
  @keyframes glitch {
    0%, 100% { transform: translate(0); }
    20% { transform: translate(-2px, 2px); }
    40% { transform: translate(-2px, -2px); }
    60% { transform: translate(2px, 2px); }
    80% { transform: translate(2px, -2px); }
  }
`;
