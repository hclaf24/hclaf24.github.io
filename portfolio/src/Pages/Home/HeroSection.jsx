import { motion } from "framer-motion";


export default function HeroSection() {
  return (
    <section id="heroSection" className="heroSection">
      <img src="./img/plant.png" alt="Plant" className="plant" />
      <div className="heroWrapper">

        <motion.div
          className="heroSectionContent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <h1 className="heroSectionTitle">hannah claflin</h1>
          <p className="heroSectionDescription">
            front-end developer & designer
          </p>
        </motion.div>
      </div>
    </section>
  );
}
