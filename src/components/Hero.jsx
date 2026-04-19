import heroImage from '../assets/hero.jpg';
import Profile from './Profile';
import SocialMedia from './SocialMedia';
import firstProfile from '../assets/profile1.jpg';
import secondProfile from '../assets/profile2.jpg';
import thirdProfile from '../assets/profile3.jpg';  

export default function Hero(){
    const socialMediaLinks = [
        { name: 'Instagram', link: 'https://www.instagram.com/' },
        { name: 'TikTok', link: 'https://www.tiktok.com/' },
        { name: 'Facebook', link: 'https://www.facebook.com/' },
    ];
    return (
        <div className="hero">
            <div className="hero-top">
                <div className="hero-text">
                    <h2 className="hero-title">Unleash Your Inner Champion Today.</h2>
                    <h2 className="hero-title">All In One Place.</h2>
                </div>
                <div className="hero-description">
                    <p>Join the ultimate tennis experience -- where passion meets performance.</p>
                    <p>and every swing brings you closer to victory.</p>
                </div>
                <button className="hero-button">Start your own journey</button>
            </div>
            <div className="hero-bottom">
                <div className="hero-info">
                    <p>Train with real professionals <br/>Get the real results.</p>
                    <div className="profiles">
                        <Profile image={firstProfile} />
                        <Profile image={secondProfile} />
                        <Profile image={thirdProfile} />
                    </div>
                </div>
                <div className="hero-social">
                    {socialMediaLinks.map((social, index) => (
                        <SocialMedia key={index} name={social.name} link={social.link} />
                    ))}
                </div>
            </div>
            <img src={heroImage} alt="Hero Image" className="hero-image" fetchpriority="high" decoding="async" />
        </div>
    )
}