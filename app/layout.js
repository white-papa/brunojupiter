import Link from 'next/link'; // 1. Import Link
import './globals.css';

export const metadata = {
  title: 'Drone App',
  description: 'Assignment 2 Frontend',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* 2. นี่คือเมนูที่เราเพิ่มเข้ามา */}
        <nav
          style={{
            padding: '1rem',
            marginBottom: '1rem',
            background: '#f0f0f0', // (พื้นหลังสีเทาอ่อน)
            borderBottom: '1px solid #ccc',
          }}
        >
          <Link href="/" style={{ marginRight: '1rem' }}>
            Page #1: View Config
          </Link>
          <Link href="/form" style={{ marginRight: '1rem' }}>
            Page #2: Log Form
          </Link>
          <Link href="/logs">Page #3: View Logs</Link>
        </nav>

        {/* 3. children (เนื้อหาของหน้า) จะอยู่ข้างล่างนี้ */}
        <main style={{ padding: '2rem' }}>{children}</main>
      </body>
    </html>
  );
}