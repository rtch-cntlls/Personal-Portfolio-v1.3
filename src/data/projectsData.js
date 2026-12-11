import { motolinkImages } from '../assets/projects/motolink/motolinkAssets';
import { erentImages } from '../assets/projects/e-rent/erentAssets';
import { ncesImages } from '../assets/projects/nces/ncesAssets';
import { careImages } from '../assets/projects/care/careAssets';

import activehubImg from '../assets/projects/project-placeholder.png';
import assetflowImg from '../assets/projects/project-placeholder.png';

import poslogin from '../assets/projects/project-placeholder.png';
import posview from '../assets/projects/project-placeholder.png';
import poscreate from '../assets/projects/project-placeholder.png';
import mvc from '../assets/projects/project-placeholder.png';

export const getProjects = () => [
    {
        title: "Project Title 1",
        categories: ["Category 1", "Web App"],
        description: "Placeholder description for project one summarizing its core purpose, key features, and target users.",
        tech: [
            "Laravel12", "MySQL", "Bootstrap5", "CSS3", "JavaScript", "AJAX", 
            "Chart.js", "ApexChart.js", "Gemini Flash 2.5 API", "IPROG SMS API", "OAuth 2.0"
        ],
        images: motolinkImages,
        link: "#",
        linkType: "demo",
        github: "#"
    },
    {
        title: "Project Title 2",
        categories: ["Category 1", "Category 2", "Web App"],
        description: "Placeholder description for project two summarizing its core purpose, key features, and target users.",
        tech: ["Laravel12", "MySQL", "Bootstrap5", "CSS3", "JavaScript", "Chart.js", "OAuth 2.0"],
        images: erentImages,
        link: "#",
        linkType: "demo",
        github: "#"
    },
    {
        title: "Project Title 3",
        categories: ["Category 1", "Web App"],
        description: "Placeholder description for project three summarizing its core purpose, key features, and target users.",
        tech: ["Next.js", "Supabase", "PostgreSQL", "Bootstrap5", "CSS3", "hCaptcha"],
        images: ncesImages,
        link: "#",
        linkType: "demo",
        github: "#"
    },
    {
        title: "Project Title 4",
        categories: ["Category 1", "Category 2"],
        description: "Placeholder description for project four summarizing its core purpose, key features, and target users.",
        tech: ["Python Flask", "MySQL", "Bootstrap5", "CSS3", "JavaScript"],
        images: [
            { img: activehubImg }
        ],
        link: "#",
        linkType: "demo",
        github: "#"
    },
    {
        title: "Project Title 5",
        categories: ["Category 1", "Web App"],
        description: "Placeholder description for project five summarizing its core purpose, key features, and target users.",
        tech: ["Next.js", "Supabase", "Bootstrap5", "CSS3"],
        images: [
            { img: assetflowImg }
        ],
        link: "#",
        linkType: "demo",
        github: "#"
    },
    {
        title: "Project Title 6",
        categories: ["Category 1", "Category 2"],
        description: "Placeholder description for project six summarizing its core purpose, key features, and target users.",
        tech: ["Laravel 12", "MySQL", "Bootstrap 5", "CSS3", "JavaScript", "OAuth 2.0"],
        images: careImages,
        link: "#",
        linkType: "demo",
        github: "#"
    },
    {
        title: "Project Title 7",
        categories: ["Desktop App", "Category 2"],
        description: "Placeholder description for project seven summarizing its core purpose, key features, and target users.",
        tech: ["Visual Basic", "MySQL", "Windows Forms"],
        images: [
            { img: poslogin },
            { img: posview },
            { img: poscreate }
        ],
        link: "#",
        linkType: "demo",
        github: "#"
    },
    {
        title: "Project Title 8",
        categories: ["Web Tool", "Category 2"],
        description: "Placeholder description for project eight summarizing its core purpose, key features, and target users.",
        tech: ["C#", "ASP.NET MVC", "Bootstrap", "CSS3"],
        images: [
            { img: mvc }
        ],
        link: "#",
        linkType: "demo",
        github: "#"
    }
];