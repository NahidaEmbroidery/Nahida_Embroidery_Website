import { useEffect, useState, type MouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { ChevronDown, Menu as MenuIcon, X } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/products';
import { NahidaLogo } from './NahidaLogo';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [productsMenuAnchor, setProductsMenuAnchor] = useState<HTMLElement | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const location = useLocation();

  const productsOpen = Boolean(productsMenuAnchor);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setProductsMenuAnchor(null);
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
  }, [location.pathname]);

  const handleOpenProductsMenu = (event: MouseEvent<HTMLElement>) => {
    setProductsMenuAnchor(event.currentTarget);
  };

  const handleCloseProductsMenu = () => {
    setProductsMenuAnchor(null);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[14px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 py-1.5 ${
      isActive ? 'text-navy font-semibold' : 'text-charcoal/80 hover:text-navy'
    }`;

  const isProductsRoute = location.pathname.startsWith('/products');

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      className={`transition-all duration-200 ${
        isScrolled
          ? 'bg-stone/95 backdrop-blur-md shadow-[0_10px_30px_-18px_rgba(9,26,52,0.22)]'
          : 'bg-stone'
      }`}
    >
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-[80px] flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
        {/* Zone 1: Brand Lockup */}
        <Link
          to="/"
          aria-label="Nahida Embroidery Home"
          className="focus-visible:outline-2 focus-visible:outline-navy shrink-0 min-w-0"
        >
          <NahidaLogo size="md" />
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-4 xl:gap-7 2xl:gap-8">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>

          {/* Products Link + Material UI Menu Trigger */}
          <div className="flex items-center gap-0.5">
            <NavLink
              to="/products"
              className={`text-[14px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 py-1.5 ${
                isProductsRoute ? 'text-navy font-semibold' : 'text-charcoal/80 hover:text-navy'
              }`}
            >
              Products
            </NavLink>
            <IconButton
              size="small"
              aria-expanded={productsOpen}
              aria-haspopup="menu"
              aria-label="Open product categories menu"
              onClick={handleOpenProductsMenu}
              className="text-charcoal/70 hover:text-navy"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  productsOpen ? 'rotate-180 text-navy' : ''
                }`}
              />
            </IconButton>

            <Menu
              anchorEl={productsMenuAnchor}
              open={productsOpen}
              onClose={handleCloseProductsMenu}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              slotProps={{
                paper: {
                  sx: {
                    mt: 1.5,
                    minWidth: 272,
                    maxHeight: '72vh',
                    py: 1,
                  },
                },
              }}
            >
              <MenuItem
                component={Link}
                to="/products"
                onClick={handleCloseProductsMenu}
                selected={location.pathname === '/products'}
                sx={{ fontWeight: 600, color: '#091A34' }}
              >
                All Product Categories
              </MenuItem>
              {PRODUCT_CATEGORIES.map((category, idx) => (
                <MenuItem
                  key={category.id}
                  component={Link}
                  to={`/products/${category.slug}`}
                  onClick={handleCloseProductsMenu}
                  selected={location.pathname === `/products/${category.slug}`}
                  className="flex items-center justify-between gap-4"
                >
                  <span>{category.shortName}</span>
                  <span className="font-serif italic text-[13px] text-gold-deep tabular-nums">
                    0{idx + 1}
                  </span>
                </MenuItem>
              ))}
            </Menu>
          </div>

          <NavLink to="/our-work" className={navLinkClass}>
            Our Work
          </NavLink>
          <NavLink to="/manufacturing" className={navLinkClass}>
            Manufacturing
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block shrink-0">
            <Button
              component={Link}
              to="/get-a-quote"
              variant="contained"
              color="primary"
              sx={{ px: 3, py: 1.35 }}
            >
              Get a Quote
            </Button>
          </div>

          <div className="lg:hidden">
            <IconButton
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              sx={{ color: '#171D26', width: 44, height: 44 }}
            >
              <MenuIcon className="w-6 h-6" />
            </IconButton>
          </div>
        </div>
      </div>

      {/* Material UI Responsive Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: '100%',
              maxWidth: { xs: '100vw', sm: 376 },
              backgroundColor: '#EAE7E1',
              borderRadius: 0,
            },
          },
        }}
      >
        <div className="flex flex-col h-full">
          <div className="px-5 h-16 flex items-center justify-between bg-stone-light shadow-[0_6px_18px_-12px_rgba(9,26,52,0.18)]">
            <NahidaLogo size="sm" />
            <IconButton
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              sx={{ color: '#171D26', width: 44, height: 44 }}
            >
              <X className="w-5 h-5" />
            </IconButton>
          </div>

          <nav aria-label="Mobile Navigation" className="flex-1 overflow-y-auto px-3 py-4">
            <List disablePadding className="space-y-1">
              <ListItemButton
                component={Link}
                to="/"
                selected={location.pathname === '/'}
                sx={{ borderRadius: 2 }}
              >
                <ListItemText
                  primary="Home"
                  slotProps={{ primary: { sx: { fontWeight: 500, fontSize: '0.98rem' } } }}
                />
              </ListItemButton>

              <ListItemButton
                component={Link}
                to="/about"
                selected={location.pathname === '/about'}
                sx={{ borderRadius: 2 }}
              >
                <ListItemText
                  primary="About Us"
                  slotProps={{ primary: { sx: { fontWeight: 500, fontSize: '0.98rem' } } }}
                />
              </ListItemButton>

              <div className="flex items-center">
                <ListItemButton
                  component={Link}
                  to="/products"
                  selected={location.pathname === '/products'}
                  sx={{ flex: 1, borderRadius: 2 }}
                >
                  <ListItemText
                    primary="Products"
                    slotProps={{ primary: { sx: { fontWeight: 500, fontSize: '0.98rem' } } }}
                  />
                </ListItemButton>
                <IconButton
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
                  aria-expanded={mobileProductsOpen}
                  aria-label="Toggle product categories"
                  sx={{ width: 44, height: 44, color: '#091A34' }}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileProductsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </IconButton>
              </div>
              <Collapse in={mobileProductsOpen} timeout="auto" unmountOnExit>
                <List disablePadding className="pl-4 pb-2 space-y-0.5 bg-stone-light/70 rounded-lg mx-1">
                  {PRODUCT_CATEGORIES.map((category) => (
                    <ListItemButton
                      key={category.id}
                      component={Link}
                      to={`/products/${category.slug}`}
                      selected={location.pathname === `/products/${category.slug}`}
                      sx={{ py: 1.15, minHeight: 44, borderRadius: 1.5 }}
                    >
                      <ListItemText
                        primary={category.shortName}
                        slotProps={{ primary: { sx: { fontSize: '0.9rem', color: '#475263' } } }}
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>

              <ListItemButton
                component={Link}
                to="/our-work"
                selected={location.pathname === '/our-work'}
                sx={{ borderRadius: 2 }}
              >
                <ListItemText
                  primary="Our Work"
                  slotProps={{ primary: { sx: { fontWeight: 500, fontSize: '0.98rem' } } }}
                />
              </ListItemButton>

              <ListItemButton
                component={Link}
                to="/manufacturing"
                selected={location.pathname === '/manufacturing'}
                sx={{ borderRadius: 2 }}
              >
                <ListItemText
                  primary="Manufacturing"
                  slotProps={{ primary: { sx: { fontWeight: 500, fontSize: '0.98rem' } } }}
                />
              </ListItemButton>

              <ListItemButton
                component={Link}
                to="/contact"
                selected={location.pathname === '/contact'}
                sx={{ borderRadius: 2 }}
              >
                <ListItemText
                  primary="Contact"
                  slotProps={{ primary: { sx: { fontWeight: 500, fontSize: '0.98rem' } } }}
                />
              </ListItemButton>
            </List>

            <div className="px-2 pt-6">
              <Button
                component={Link}
                to="/get-a-quote"
                variant="contained"
                color="primary"
                fullWidth
                size="large"
              >
                Get a Quote
              </Button>
            </div>
          </nav>
        </div>
      </Drawer>
    </AppBar>
  );
}
