const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-page px-6 py-5 text-center text-[0.9rem] text-text-muted">
        <p className="m-0">&copy; {CURRENT_YEAR} amandesignser</p>
      </div>
    </footer>
  )
}

export default Footer
