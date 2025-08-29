import { Provider } from 'react-redux';
import { store } from '@/app/store/store';
import QueryProvider from './QueryProvider';
import ThemeProvider from './ThemeProvider';

export default function AppProviders({ children }) {
  return (
    <Provider store={store}>
      <QueryProvider>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </QueryProvider>
    </Provider>
  );
}
