import Navbar from "./Navbar";
import Footer from "./Footer";
import { usePets } from "./context/PetContext";

const featuredStories = [
    { title: "A new beginning for Buddy", text: "Buddy spent months waiting for a family. A loving home finally gave him the confidence to become the playful companion he was meant to be.", image: "https://i.pinimg.com/736x/64/fe/45/64fe457e8a7d24932feef9fee5f67586.jpg" },
    { title: "Luna found her person", text: "Luna needed a calm environment and someone willing to be patient. Today she has exactly that — and plenty of sunny windows to enjoy.", image: "https://i.pinimg.com/736x/40/86/b4/4086b4e344f17b8ca30f5ca05d92bdbd.jpg" },
    { title: "From foster home to forever", text: "What started as a temporary foster stay became a permanent friendship. Sometimes the home you need is closer than you think.", image: "https://i.pinimg.com/1200x/17/63/ad/1763adea24787bd9bd373d251a4d678e.jpg" }
];
function Stories() {
    const { stories } = usePets();
    const approved = stories.filter(story => story.status === "Approved");
    const allStories = [...featuredStories, ...approved.map(story => ({ title: story.title, text: story.text, author: story.name }))];
    return <><Navbar /><main className="inner-page"><section className="page-hero stories-hero"><div><div className="eyebrow">HAPPY STORIES</div><h1>Every adoption is <span>a new chapter.</span></h1><p>Read stories made possible by people who chose to care.</p></div></section>
        <section className="stories-section">{allStories.map((story, index) => <article className={`story-card ${index % 2 !== 0 ? "story-reverse" : ""}`} key={`${story.title}-${index}`}><div className="story-image">{story.image ? <img src={story.image} alt={story.title} /> : <div className="community-story-image">🐾</div>}</div><div className="story-content"><div className="eyebrow">STORY {String(index + 1).padStart(2, "0")}</div><h2>{story.title}</h2><p>{story.text}</p>{story.author && <small>Shared by {story.author}</small>}</div></article>)}</section>
        <section className="stories-cta"><div className="eyebrow">YOUR STORY COULD BE NEXT</div><h2>Ready to create a <span>happy ending?</span></h2><p>Share your experience through our Contact page. Approved stories will appear here.</p><a href="/contact" className="button-primary">Share your story →</a></section></main><Footer /></>;
}
export default Stories;
