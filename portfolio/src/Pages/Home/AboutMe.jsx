export default function AboutMe() {
  return (
    <section id="AboutMe" className="aboutSection">
      <img src="./img/about-me.png" alt="About Me" className="aboutImg" />
      <div id="AboutSectionBox" className="aboutSectionBox">
        <div className="titleContainer">
          <p className="sectionTitle">About</p>
          <h1>About Me</h1>
        </div>
        <div className="aboutSectionDescriptionBox">
          <p className="aboutSectionDescription">Hi there! I’m Hannah Claflin, a proud Austin, Texas native with a passion for creativity, technology, and personal growth. Born and raised in the vibrant city of Austin, I’ve always been inspired by its unique blend of innovation and artistry.</p>
          <p className="aboutSectionDescription">When I’m not diving into code or tackling new projects, you’ll likely find me surrounded by my favorite plants, especially succulents, or exploring creative outlets like painting and crafting. My love for nature and creativity fuels my approach to problem-solving and design, blending structure with a touch of artistry.</p>
          <p className="aboutSectionDescription">I believe in creating meaningful, user-focused experiences and thrive on bringing ideas to life, whether through technology or on a canvas. Thanks for stopping by! Feel free to explore my work and reach out.</p>
        </div>
      </div>
      <img src="./img/flower.svg" alt="Flower" className="flowerImg" />
    </section>
  )
}