import './globals.css';

export const metadata = {
  title: 'Marketing Skills Dashboard',
  description: '41 AI marketing skills + 64 tool integrations — your complete marketing operations hub',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
