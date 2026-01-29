import celebrateGif from "../assets/pokemon-celebration.gif";
import Dropdown from "./Dropdown";

const YoutubeEmbed = ({ embedId }) => (
  <div className="video">
    <iframe
      width="853"
      height="480"
      src={`https://www.youtube.com/embed/${embedId}`}
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
      title="YouTube video player"
    ></iframe>
  </div>
);

export function Congrats({ children }) {
  return (
    <div>
      <h2>🎉 Congratulations!!! You've caught them all!!! 🎉</h2>
      <img className="img-c" src={celebrateGif} alt="Celebrating Pokémon Gif" />
      <h3>You really are the very best!</h3>
      <h4>Here's a gift for you!</h4>
      <br />
      <Dropdown menu={false}>
        <YoutubeEmbed embedId={"6xKWiCMKKJg"} />
      </Dropdown>
      <br />
      {children}
    </div>
  );
}
