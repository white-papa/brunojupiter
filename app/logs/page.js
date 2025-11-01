'use client';

import { useState, useEffect } from 'react';

export default function LogsPage() {
  // 1. State สำหรับเก็บ "รายการ" (Array) ของ logs
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ดึง API URL จาก .env
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const droneId = process.env.NEXT_PUBLIC_DRONE_ID;

  // 2. useEffect จะทำงาน 1 ครั้งตอนหน้าเว็บเปิด
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        // 3. ยิง API "GET /logs/{droneId}" (Assignment #1)
        const response = await fetch(`${apiUrl}/logs/${droneId}`);

        if (!response.ok) {
          throw new Error('Failed to fetch logs');
        }
        
        const data = await response.json();
        setLogs(data); // เก็บ Array ของ logs ลงใน state

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, [apiUrl, droneId]);

  // --- ส่วนของการแสดงผล (UI) ---

  if (loading) {
    return <div>Loading logs for Drone {droneId}...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      <h1>Page #3: View Logs</h1>
      <p>Showing the 12 most recent logs for Drone ID: {droneId}</p>

      {/* 4. ตรวจสอบว่ามี log หรือไม่ */}
      {logs.length === 0 ? (
        <p>No logs found.</p>
      ) : (
        // 5. ถ้ามี ให้ .map() เพื่อวนลูปแสดงผล
        <ul style={{ border: '1px solid black', padding: '1rem', background: '#fafafa' }}>
          {logs.map((log) => (
            // 6. log.id คือ key ที่ React ใช้แยกแยะ
            <li key={log.id} style={{ marginBottom: '0.5rem', borderBottom: '1px solid #eee' }}>
              <strong>Date:</strong> {new Date(log.created).toLocaleString()} <br />
              <strong>Temp:</strong> {log.celsius}°C
            </li>
          ))}
        </ul>
      )}
    </>
  );
}