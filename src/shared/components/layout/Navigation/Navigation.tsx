import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Button } from '@/shared/components/ui/primitives/Button';
import { useTheme } from '@/app/providers/ThemeProvider';
import { logout } from '@/features/auth/store/authSlice';
import { ROUTES } from '@/app/router/routes';

export function Navigation() {
  const dispatch = useDispatch();
  const { theme, toggleTheme } = useTheme();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          Ultimate App
        </Link>
        
        <div className="flex items-center gap-4">
          <Link to={ROUTES.DASHBOARD}>Dashboard</Link>
          <Link to={ROUTES.USERS.LIST}>Users</Link>
          
          <Button variant="outline" onClick={toggleTheme}>
            {theme === 'light' ? '🌙' : '☀️'}
          </Button>
          
          {user && (
            <div className="flex items-center gap-2">
              <span>Hello, {user.name}</span>
              <Button variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
