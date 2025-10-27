import circularLogo from "@assets/NSPC LOGO - Transparent.png";
import faviconFinal from "@assets/NSPC Favicon.png";

export default function LogoPreview() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">North Shore Pickleball Club - Logo & Favicon</h1>
        
        <div className="grid gap-8">
          <div className="bg-card p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Main Club Logo</h2>
            <div className="flex justify-center bg-white p-8 rounded">
              <img src={circularLogo} alt="NSPC Circular Badge Logo" className="max-w-md" />
            </div>
          </div>
          
          <div className="bg-card p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Final Favicon: Clean Navy on White</h2>
            <div className="flex gap-4 items-center justify-center bg-gray-100 p-8 rounded">
              <div className="bg-white p-2 rounded border">
                <p className="text-sm text-center mb-2">Actual Size (32x32)</p>
                <img src={faviconFinal} alt="NSPC Final Favicon" className="w-8 h-8" />
              </div>
              <div className="bg-white p-2 rounded border">
                <p className="text-sm text-center mb-2">2x Preview (64x64)</p>
                <img src={faviconFinal} alt="NSPC Final Favicon" className="w-16 h-16" />
              </div>
              <div className="bg-white p-2 rounded border">
                <p className="text-sm text-center mb-2">Large Preview</p>
                <img src={faviconFinal} alt="NSPC Final Favicon" className="w-32 h-32" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}