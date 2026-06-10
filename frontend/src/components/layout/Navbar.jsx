import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-outline-variant">
      <div className="max-w-container mx-auto px-margin-mobile lg:px-margin-desktop">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-[28px] leading-none text-primary font-poppins font-extrabold tracking-tight">
              MindLift
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/community"
              className="text-body-md text-onsurface hover:text-primary transition-colors"
            >
              Community
            </Link>
            <Link
              to="/find-support"
              className="text-body-md text-onsurface hover:text-primary transition-colors"
            >
              Find Support
            </Link>
            <Link
              to="/experts"
              className="text-body-md text-onsurface hover:text-primary transition-colors"
            >
              Experts
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-body-md text-onsurface hover:text-primary transition-colors font-medium"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-5 py-1.5 bg-primary text-white text-sm font-medium rounded-xl hover:bg-primary/90 transition-all shadow-ambient"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
