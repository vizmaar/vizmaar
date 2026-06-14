"use client";

import { useState, useEffect } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { ToolLayout, ToolResult } from "./ToolLayout";
import { downloadDataUrl } from "@/lib/utils";

export default function QRCodeGenerator() {
  const [text, setText] = useState("https://vizmaar.com");
  const [size, setSize] = useState(256);
  const [qrDataUrl, setQrDataUrl] = useState("");

  useEffect(() => {
    if (!text.trim()) {
      setQrDataUrl("");
      return;
    }
    QRCode.toDataURL(text, { width: size, margin: 2, color: { dark: "#0f172a", light: "#ffffff" } })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [text, size]);

  return (
    <ToolLayout>
      <div>
        <Label htmlFor="qr-text">Text or URL</Label>
        <Textarea id="qr-text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter URL, text, or WiFi credentials..." />
      </div>
      <div>
        <Label htmlFor="qr-size">Size (px): {size}</Label>
        <input id="qr-size" type="range" min="128" max="512" step="32" value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full accent-brand" />
      </div>
      {qrDataUrl && (
        <ToolResult label="Preview">
          <div className="flex flex-col items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qrDataUrl} alt="Generated QR Code" width={size} height={size} className="rounded-lg border border-border max-w-full h-auto" />
            <Button onClick={() => downloadDataUrl(qrDataUrl, "qrcode.png")}>Download PNG</Button>
          </div>
        </ToolResult>
      )}
    </ToolLayout>
  );
}
