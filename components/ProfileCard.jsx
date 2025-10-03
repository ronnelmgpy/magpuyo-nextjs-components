export default function ProfileCard() {
  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", borderRadius: "8px", boxShadow: "2px 2px 10px rgba(0,0,0,0.1)" }}>
      <img 
        src="https://picsum.photos/200" 
        alt="Profile" 
        style={{ borderRadius: "50%", width: "150px", height: "150px" }}
      />
      <h2>Ronnel Magpuyo</h2>
      <p>Age: 20</p>
      <p>I am a beginner learning Next.js and React!</p>
    </div>
  );
}