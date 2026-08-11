import { motion } from "framer-motion";


export default function HeroSection() {
  const scrollToAbout = () => {
    const section = document.getElementById("AboutMe");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="heroSection" className="heroSection">
      <img src="./img/plant.png" alt="Plant" className="plant" />
      <motion.div className="heroWrapper"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >

        <div className="heroSectionContent">
          <h1 className="heroSectionTitle">hannah claflin</h1>
          <p className="heroSectionDescription">
            front-end developer & designer
          </p>

        </div>

        <button onClick={scrollToAbout} className="scrollToAbout">
          <img src="./img/arrow.svg" alt="Down Arrow" className="downArrow" />
        </button>
      </motion.div>
      
    </section>
  );
}
