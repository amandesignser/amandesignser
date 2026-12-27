import { classNames } from '../../utils/helpers.js'

function Navbar({ currentPath = '/', onNavigate, theme, onToggleTheme }) {
  const handleLinkClick = (event, path) => {
    if (!onNavigate) {
      return
    }
    event.preventDefault()
    onNavigate(path)
  }

  return (
    <header className="border-b border-border bg-bg">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-6 py-4">
        <a
          className="text-base font-semibold"
          href="#/"
          onClick={(event) => handleLinkClick(event, '/')}
        >
          amandesignser
        </a>

        <nav className="flex items-center gap-5" aria-label="Primary navigation">
          <a
            className={classNames(
              'text-[0.95rem] hover:text-text',
              currentPath === '/' ? 'text-text' : 'text-text-muted',
            )}
            href="#/"
            onClick={(event) => handleLinkClick(event, '/')}
          >
            Home
          </a>
          <a
            className={classNames(
              'text-[0.95rem] hover:text-text',
              currentPath === '/projects' ? 'text-text' : 'text-text-muted',
            )}
            href="#/projects"
            onClick={(event) => handleLinkClick(event, '/projects')}
          >
            Projects
          </a>
          {onToggleTheme && (
            <button
              type="button"
              className="cursor-pointer rounded-radius border border-border bg-bg-muted px-3 py-1.5 text-[0.85rem] text-text"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
