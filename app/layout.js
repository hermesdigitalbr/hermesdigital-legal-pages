import './globals.css';

export const metadata = {
  title: 'Hermes Digital - Legal',
  description: 'Privacy, Terms, and Support for Lull baby sleep tracker',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          {children}
        </div>
      </body>
    </html>
  );
}
