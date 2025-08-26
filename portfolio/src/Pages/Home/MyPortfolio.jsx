import data from "../../data/index.json"

export default function MyPortfolio() {
  return <section className="portfolioSection" id="MyPortfolio">
    <div className="portfolioContainerBox">
      <div className="titleContainer">
        <p className="sectionTitle">Recent Projects</p>
        <h2>My Portfolio</h2>
      </div>
      <a href="https://github.com/hclaf24" target="_blank">
        <button className="btn githubBtn">
          <img src="./img/GitHub_Logo_White.png"/>
        </button>
      </a>
    </div>
    <div className="portfolioSectionContainer">
      {data?.portfolio?.map((item, index) => (
        <div key={index} className="portfolioSectionCard">
          <div className="portfolioSectionImg">
            <img src={item.src} alt="Placeholder" />
          </div>
          <div className="portfolioSectionCardContent">
            <div>
              <h3 className="portfolioSectionTitle">{item.title}</h3>
              <p className="text-md">{item.description}</p>
            </div>
            <a href={item.link} target="_blank" className="text-sm portfolioLink">
              <p>View demo</p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 20 19"
                fill="none"
              >
                <path
                  d="M4.66667 1.66675H18V15.0001M18 1.66675L2 17.6667L18 1.66675Z"
                  stroke="currentColor"
                  strokeWidth="2.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      ))}
    </div>
  </section>
}