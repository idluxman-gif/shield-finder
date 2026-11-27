import Link from "next/link";
import PageNav from "@/components/PageNav";

export const metadata = {
  title: "Privacy Policy | ShieldFinder",
  description: "Read the ShieldFinder.com privacy policy covering data collection, quote requests, cookies, Google AdSense, Google Analytics, and your rights under CCPA and GDPR.",
  alternates: { canonical: "/privacy-policy/" },
};

const h2Style = { fontSize: 22, fontWeight: 800, color: "#0C1A2E", margin: "32px 0 12px" };
const h3Style = { fontSize: 16, fontWeight: 700, color: "#0C1A2E", margin: "16px 0 8px" };

export default function PrivacyPolicyPage() {
  return (
    <div style={{minHeight:"100vh",background:"#F0F9FF",fontFamily:"Inter,system-ui,sans-serif"}}>
      <PageNav />
      <div style={{maxWidth:680,margin:"0 auto",padding:"32px 20px 48px"}}>
        <nav style={{marginBottom:20,fontSize:12,color:"#94A3B8"}}>
          <Link href="/" style={{color:"#94A3B8",textDecoration:"none"}}>Home</Link>{" / "}
          <span style={{color:"#64748B"}}>Privacy Policy</span>
        </nav>
        <h1 style={{margin:"0 0 6px",fontSize:28,fontWeight:900,color:"#0C1A2E"}}>Privacy Policy</h1>
        <p style={{fontSize:13,color:"#94A3B8",margin:"0 0 24px"}}><strong>Last Updated:</strong> November 27, 2026</p>

        <div style={{fontSize:15,color:"#374151",lineHeight:1.8}}>
          <p>ShieldFinder.com (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates the website located at www.shieldfinder.com. This Privacy Policy explains how we collect, use, and protect your information when you visit our website.</p>

          <h2 style={h2Style}>Information We Collect</h2>
          <h3 style={h3Style}>Information You Provide</h3>
          <p>When you request a quote from an auto glass shop, contact us through our website, or email us, we may collect your name, phone number, email address, ZIP code, vehicle details, and any other information you choose to include in your message.</p>
          <h3 style={h3Style}>Information Collected Automatically</h3>
          <p>When you visit our website, we automatically collect certain technical information, including device and browser information, usage data, IP address, and cookies and similar technologies.</p>

          <h2 style={h2Style}>How We Use Your Information</h2>
          <p>We use the information we collect to operate, maintain, and improve ShieldFinder.com, respond to your inquiries, handle your quote requests, analyze website traffic, display relevant advertising through third-party ad networks, detect and prevent fraud, and comply with legal obligations.</p>
          <p><strong>Quote requests:</strong> when you fill in a quote form on a shop&rsquo;s page, the details you enter may be passed to the auto glass shop you asked about, so that the shop can contact you about your request. We keep a record of the request so we can follow up and deal with any problems.</p>
          <p>We do not sell your personal information to third parties.</p>

          <h2 style={h2Style}>Third-Party Services</h2>
          <p>We use Google AdSense to display advertisements and Google Analytics to understand how visitors interact with our website. Google may use cookies to show ads based on your visits to this and other websites. You can opt out of personalized advertising by visiting Google&rsquo;s Ads Settings.</p>

          <h2 style={h2Style}>Cookies</h2>
          <p>We use essential cookies for basic functionality, analytics cookies set by Google Analytics, and advertising cookies set by Google AdSense. Most web browsers allow you to control or block cookies through their settings.</p>

          <h2 style={h2Style}>Data Retention</h2>
          <p>We retain automatically collected data for up to 26 months, after which it is aggregated or deleted. We retain quote requests and email correspondence for as long as necessary to handle your request.</p>

          <h2 style={h2Style}>Your Rights</h2>
          <p><strong>For California Residents (CCPA):</strong> You have the right to know what personal information we collect, request deletion, and opt out of the sale of your personal information (note: we do not sell personal information).</p>
          <p><strong>For European Visitors (GDPR):</strong> You have the right to access, correct, delete, restrict, and port your personal data, and to withdraw consent at any time.</p>
          <p>To exercise any of these rights, contact us at info@shieldfinder.com.</p>

          <h2 style={h2Style}>Children&rsquo;s Privacy</h2>
          <p>ShieldFinder.com is not directed at children under the age of 13. We do not knowingly collect personal information from children under 13.</p>

          <h2 style={h2Style}>Security</h2>
          <p>We take reasonable measures to protect the information collected through our website. However, no method of transmission over the internet is completely secure.</p>

          <h2 style={h2Style}>Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. When we do, we will revise the &ldquo;Last Updated&rdquo; date at the top of this page.</p>

          <h2 style={h2Style}>Contact Us</h2>
          <p>If you have questions about this Privacy Policy, please contact us at <a href="mailto:info@shieldfinder.com" style={{color:"#0369A1"}}>info@shieldfinder.com</a>.</p>
        </div>
      </div>
    </div>
  );
}
