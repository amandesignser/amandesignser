function NotFound({ onNavigate }) {
  return (
    <section className="py-8">
      <h1 className="m-0 mb-3 text-[2rem] font-bold">404 – Page Not Found</h1>
      <p className="m-0 mb-4 text-text-muted">
        The page you are looking for does not exist.
      </p>
      {onNavigate && (
        <a
          className="font-medium text-accent hover:text-accent-hover hover:underline"
          href="#/"
          onClick={(event) => {
            event.preventDefault()
            onNavigate('/')
          }}
        >
          Back to Home
        </a>
      )}
    </section>
  )
}

export default NotFound
