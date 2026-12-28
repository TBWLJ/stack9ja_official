import { ImageResponse } from "next/og";

export const alt = "Stack9ja professional business websites starting at ₦35,000";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: "#f4f7fb", color: "#101b2a", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 15, fontWeight: 800, fontSize: 30 }}>
        <div style={{ width: 42, height: 42, borderRadius: 12, background: "#2857d9", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 20 }}>S9</div>
        <span>Stack<span style={{ color: "#28a968" }}>9ja</span></span>
        <span style={{ marginLeft: 6, color: "#647386", fontSize: 12, letterSpacing: 2 }}>BUILD · LAUNCH · SCALE</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 880 }}>
        <div style={{ color: "#2857d9", fontSize: 16, fontWeight: 700, letterSpacing: 2 }}>PROFESSIONAL WEBSITE DESIGN IN NIGERIA</div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 17, fontSize: 66, lineHeight: 1.05, fontWeight: 750, letterSpacing: -3 }}><span>Your business deserves</span><span>a <span style={{ color: "#2857d9" }}>proper place online.</span></span></div>
        <div style={{ marginTop: 25, color: "#53677d", fontSize: 24 }}>Professional business websites starting from</div>
        <div style={{ marginTop: 3, fontSize: 48, fontWeight: 800, color: "#173ba8" }}>NGN 35,000</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #d9e2ec", paddingTop: 18, color: "#53677d", fontSize: 16 }}>
        <span>Professional Technology. Accessible Pricing. Reliable Delivery.</span>
        <span>stack9ja.com.ng/build</span>
      </div>
    </div>,
    { ...size },
  );
}
