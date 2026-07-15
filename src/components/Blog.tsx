import './Blog.css';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'Building for Performance: Core Web Vitals Best Practices',
      date: 'MAY 20, 2024',
      readTime: '5 MIN READ',
      image: './images/projects/02_interactive_quiz_app.png'
    },
    {
      id: 2,
      title: 'The Developer\'s Guide to Clean CSS Architecture',
      date: 'MAY 10, 2024',
      readTime: '6 MIN READ',
      image: './images/projects/04_expense_tracker.png'
    },
    {
      id: 3,
      title: 'Design Systems That Scale: Lessons Learned',
      date: 'APR 28, 2024',
      readTime: '4 MIN READ',
      image: './images/projects/06_task_management_board.png'
    }
  ];

  return (
    <section className="blog-contact section-padding" id="blog">
      <div className="section-content blog-inner">
        <div className="blog-section">
          <div className="section-header">
            <h2 className="section-title">LATEST FROM THE BLOG</h2>
            <a href="#" className="view-all">VIEW ALL POSTS <span className="arrow">→</span></a>
          </div>
          
          <div className="blog-list">
            {posts.map((post) => (
              <div className="blog-item" key={post.id}>
                <div className="blog-image-wrapper">
                  <img src={post.image} alt={post.title} className="blog-image" />
                </div>
                <div className="blog-info">
                  <h3 className="blog-title"><a href="#">{post.title}</a></h3>
                  <div className="blog-meta">
                    <span>{post.date}</span>
                    <span className="dot">·</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="contact-section">
          <div className="contact-card">
            <div className="contact-content">
              <div className="contact-header">
                <div className="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </div>
                <h2 className="contact-title">LET'S WORK<br/>TOGETHER</h2>
              </div>
              
              <p className="contact-desc">
                Have a project in mind or just want to say hello?<br/>I'd love to hear from you.
              </p>
              
              <ul className="contact-details">
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  <span>hello@arthurgeneral.dev</span>
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  <span>+63 912 345 6789</span>
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  <span>Philippines</span>
                </li>
              </ul>
            </div>
            <div className="contact-image-wrapper">
              <img src="./images/blog_abstract.png" alt="Abstract Architecture" className="contact-image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
