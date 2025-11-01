'use client'; // บอก Next.js ว่าหน้านี้ทำงานในฝั่ง Client (เบราว์เซอร์)

import { useState, useEffect } from 'react';

export default function ConfigPage() {
  // สร้าง state มารอเก็บข้อมูล Config
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ดึง DRONE_ID และ API_URL จาก .env.local
  const droneId = process.env.NEXT_PUBLIC_DRONE_ID;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  // useEffect จะทำงาน 1 ครั้งตอนหน้าเว็บเปิด
  useEffect(() => {
    // สร้าง function สำหรับดึงข้อมูล
    const fetchConfig = async () => {
      // ตรวจสอบว่า apiUrl มีค่าหรือไม่
      if (!apiUrl) {
        setError('API URL not configured');
        setLoading(false);
        return;
      }

      try {
        // นี่คือการเรียก API Server (Assignment #1) ที่เราทำไว้!
        const response = await fetch(`${apiUrl}/configs/${droneId}`);

        if (!response.ok) {
          throw new Error('Failed to fetch config');
        }
        
        const data = await response.json();
        setConfig(data); // เก็บข้อมูลที่ได้ใน state

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // ไม่ว่าจะสำเร็จหรือล้มเหลว ก็หยุดหมุน
      }
    };

    fetchConfig();
  }, [apiUrl, droneId]); // ใส่ตัวแปรไว้เพื่อให้ useEffect ทำงานถูกต้อง

  // --- ส่วนของการแสดงผล (UI) ---

  if (loading) {
    return <div>Loading config for Drone {droneId}...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!config) {
    return <div>No config found.</div>;
  }

  // ถ้าสำเร็จ ให้แสดงผล 4 field ตามโจทย์
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Page #1: View Config</h1>
      <div style={{ border: '1px solid black', padding: '1rem', width: '300px' }}>
        <p>
          <strong>Drone ID:</strong> {config.drone_id}
        </p>
        <p>
          <strong>Drone Name:</strong> {config.drone_name}
        </p>
        <p>
          <strong>Light:</strong> {config.light}
        </p>
        <p>
          <strong>Country:</strong> {config.country}
        </p>
      </div>
    </main>
  );
}