import React, { useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function GitHubQR() {
  const qrRef = useRef(null);

  const githubLink = "https://github.com/pmastan/";

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector("canvas");
    const url = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = url;
    link.download = "github-qr.png";
    link.click();
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>My GitHub QR Code</h2>

      <div ref={qrRef} style={styles.qrBox}>
        <QRCodeCanvas value={githubLink} size={220} />
      </div>

      <p style={styles.text}>Scan to open my GitHub profile</p>

      <button onClick={downloadQR} style={styles.button}>
        Download QR
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
  },
  heading: {
    marginBottom: "20px",
    color: "#333",
  },
  qrBox: {
    display: "inline-block",
    padding: "15px",
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "10px",
  },
  text: {
    marginTop: "15px",
    color: "#555",
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    border: "none",
    background: "#003366",
    color: "#fff",
    borderRadius: "5px",
    cursor: "pointer",
  },
};