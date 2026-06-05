import './globals.css';
import { AppProvider } from '@/context/AppContext';

export const metadata = {
  title: 'ravepass - Find your next rave',
  description: 'Discover the most electrifying events across the globe. From underground warehouse sets to sun-soaked festivals, ravepass connects you to the beat.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}

