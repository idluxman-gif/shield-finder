import Link from "next/link";
import PageNav from "@/components/PageNav";

export const metadata = {
  title: "Terms of Service | ShieldFinder",
  description: "Terms of Service for ShieldFinder.com including disclaimers on auto glass shop listing accuracy, quote requests, acceptable use, and limitation of liability.",
  alternates: { canonical: "/terms/" },
};

const h2Style = { fontSize: 22, fontWeight: 800, color: "#0C1A2E", margin: "32px 0 12px" };

export default function TermsPage() {
  return (
    <div style={{minHeight:"100vh",background:"#F0F9FF",fontFamily:"Inter,system-ui,sans-serif"}}>
      <PageNav />
      <div style={{maxWidth:680,margin:"0 auto",padding:"32px 20px 48px"}}>
        <nav style={{marginBottom:20,fontSize:12,color:"#94A3B8"}}>
          <Link href="/" style={{color:"#94A3B8",textDecoration:"none"}}>Home</Link>{" / "}
          <span style={{color:"#64748B"}}>Terms of Service</span>
        </nav>
        <h1 style={{margin:"0 0 6px",fontSize:28,fontWeight:900,color:"#0C1A2E"}}>Terms of Service</h1>
        <p style={{fontSize:13,color:"#94A3B8",margin:"0 0 24px"}}><strong>Last Updated:</strong> November 27, 2026</p>

        <div style={{fontSize:15,color:"#374151",lineHeight:1.8}}>
          <p>Welcome to ShieldFinder.com. These Terms of Service govern your access to and use of the website located at www.shieldfinder.com, operated by ShieldFinder.com. By accessing or using the Site, you agree to be bound by these Terms.</p>

          <h2 style={h2Style}>1. About the Site</h2>
          <p>ShieldFinder.com is a free online directory that helps drivers find independent auto glass repair and windshield replacement shops across the United States. We aggregate and publish shop information as a public resource.</p>

          <h2 style={h2Style}>2. Use of the Site</h2>
          <p>You may use the Site for lawful, personal, non-commercial purposes. You agree not to scrape or crawl data without written consent, interfere with the Site&rsquo;s functionality, reproduce content for commercial purposes, submit false quote requests, or transmit spam or unwanted communications.</p>

          <h2 style={h2Style}>3. Shop Listing Information &mdash; Disclaimer</h2>
          <p>The shop listings are provided <strong>&ldquo;as is&rdquo;</strong> and <strong>&ldquo;as available.&rdquo;</strong> We make reasonable efforts to verify accuracy but do not guarantee that any listing information is accurate, complete, current, or reliable. <strong>Before visiting any shop, we strongly recommend contacting the shop directly to confirm prices, insurance acceptance, and availability.</strong></p>

          <h2 style={h2Style}>4. Quote Requests</h2>
          <p>When you send a quote request through the Site, the details you enter may be passed to the auto glass shop you asked about. Any quote, price, or work agreed is between you and that shop. ShieldFinder.com is not a party to that agreement.</p>

          <h2 style={h2Style}>5. No Endorsement</h2>
          <p>Inclusion of a shop in our directory does not constitute an endorsement, recommendation, or guarantee of that shop&rsquo;s products, services, quality, or business practices. Featured or Premium listings are paid placements and are clearly labeled.</p>

          <h2 style={h2Style}>6. Intellectual Property</h2>
          <p>All content on the Site is the property of ShieldFinder.com or its licensors and is protected by United States and international intellectual property laws.</p>

          <h2 style={h2Style}>7. Third-Party Links</h2>
          <p>The Site contains links to third-party websites. We do not control, endorse, or assume responsibility for the content or practices of third-party websites.</p>

          <h2 style={h2Style}>8. Limitation of Liability</h2>
          <p>To the fullest extent permitted by law, ShieldFinder.com shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising out of your use of the Site, inaccuracies in shop listings, or any interactions with listed shops.</p>

          <h2 style={h2Style}>9. Disclaimer of Warranties</h2>
          <p>The Site is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis, without warranties of any kind, either express or implied.</p>

          <h2 style={h2Style}>10. Changes to These Terms</h2>
          <p>We reserve the right to modify these Terms at any time. Your continued use of the Site after changes constitutes acceptance of the revised Terms.</p>

          <h2 style={h2Style}>11. Contact Us</h2>
          <p>If you have questions about these Terms of Service, please contact us at <a href="mailto:info@shieldfinder.com" style={{color:"#0369A1"}}>info@shieldfinder.com</a>.</p>
        </div>
      </div>
    </div>
  );
}
