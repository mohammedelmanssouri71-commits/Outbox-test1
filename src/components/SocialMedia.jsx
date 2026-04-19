import { ArrowUpRight } from "lucide-react"
export default function SocialMedia({name, link}) {
    return (
        <div className="social-item">
            <a href={link} target="_blank" rel="noopener noreferrer" className="social-link">
                {name} <ArrowUpRight />
            </a>
        </div>
    )
}                               