"use client";

import { useState } from "react";
import styles from "../page.module.css";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      window.location.href = "/dashboard";
    } else {
      alert("❌ Xatolik: " + (data?.message || "Login failed"));
    }
  }

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Tizimga kirish</h1>

      <form onSubmit={handleLogin} className={styles.form}>
        <input
          type="email"
          className={styles.input}
          placeholder="Emailingiz..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          className={styles.input}
          placeholder="Parolingiz..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className={styles.button}>
          Kirish
        </button>

        <p className={styles.registerText}>
          Akkount yo‘qmi? <Link href="/register">Ro‘yxatdan o‘ting</Link>
        </p>
      </form>
    </main>
  );
}