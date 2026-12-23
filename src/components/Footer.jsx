function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>&copy; {new Date().getFullYear()} Code211. Student-led D211 Hackathon.</p>
        <a href="#top" className="footer-top">Back to top</a>
      </div>
    </footer>
  )
}

export default Footer