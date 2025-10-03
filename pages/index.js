import Header from "../components/Header.jsx";
import ProfileCard from "../components/ProfileCard.jsx";
import SkillsList from "../components/SkillsList.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif", margin: "20px" }}>
      <Header />
      <ProfileCard /> 
      <SkillsList />
      <Footer />
    </div>
  );
}
