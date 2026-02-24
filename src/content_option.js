import filmzone from "./assets/images/filmzone.jpg"
import call from "./assets/images/call.jpg"
import komparativistika from "./assets/images/komparativistika.jpg"
import ubtuit from "./assets/images/ubtuit.jpg"
import tahlil from "./assets/images/tahlil.jpg"

const logotext = "XonTeam";
const meta = {
    title: "XonTeam",
    description: "We are a team of developers creating the future.",
};

const introdata = {
    title: "FUTURE DEV",
    animated: {
        first: "Lorem ipsum dolor sit amet",
        second: "Consectetur adipiscing elit",
        third: "Sed do eiusmod tempor",
    },
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    your_img_url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1740&q=80",
};

const dataabout = {
    title: "About XonTeam",
    aboutme: "We are a cutting-edge technology company dedicated to building innovative solutions that shape the future. Our team of passionate experts combines creativity with technical excellence to deliver exceptional results for our clients worldwide.",
};

const companyInfo = {
    mission: "To empower businesses through innovative technology solutions that drive growth and transform industries.",
    vision: "To be the leading force in digital transformation, creating a future where technology seamlessly enhances every aspect of business and life.",
    values: [
        {
            title: "Innovation",
            description: "We constantly push boundaries and explore new technologies to stay ahead of the curve."
        },
        {
            title: "Excellence",
            description: "We are committed to delivering the highest quality in everything we do."
        },
        {
            title: "Collaboration",
            description: "We believe in the power of teamwork and open communication."
        },
        {
            title: "Integrity",
            description: "We operate with transparency, honesty, and ethical standards."
        }
    ],
    achievements: [
        { number: "50+", label: "Projects Delivered" },
        { number: "100K+", label: "Users Worldwide" },
        { number: "15+", label: "Industry Awards" },
        { number: "98%", label: "Client Satisfaction" }
    ]
};

const worktimeline = [{
    jobtitle: "Lorem Ipsum",
    where: "Company A",
    date: "2023",
},
{
    jobtitle: "Dolor Sit",
    where: "Company B",
    date: "2024",
},
];

const skills = [{
    name: "Lorem",
    value: 90,
},
{
    name: "Ipsum",
    value: 85,
},
{
    name: "Dolor",
    value: 80,
},
{
    name: "Sit",
    value: 75,
},
{
    name: "Amet",
    value: 60,
},
];

const services = [{
    title: "Lorem Ipsum 1",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
},
{
    title: "Lorem Ipsum 2",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
},
{
    title: "Lorem Ipsum 3",
    description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
},
];

const team = [
    {
        name: "Alex Johnson",
        role: "Lead Developer",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
        bio: "Full-stack developer with 8+ years of experience in building scalable web applications. Passionate about clean code and modern architecture.",
        skills: ["React", "Node.js", "TypeScript", "AWS", "Docker"],
        experience: [
            { company: "Tech Corp", role: "Senior Developer", years: "2020-2024" },
            { company: "StartupXYZ", role: "Full Stack Dev", years: "2018-2020" }
        ],
        socials: {
            github: "https://github.com",
            linkedin: "https://linkedin.com"
        },
        portfolioProjects: ["Project Alpha", "Project Delta"]
    },
    {
        name: "Sarah Chen",
        role: "UI/UX Designer",
        photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
        bio: "Creative designer focused on user-centered design and creating beautiful, functional interfaces that users love.",
        skills: ["Figma", "Adobe XD", "UI Design", "Prototyping", "Design Systems"],
        experience: [
            { company: "Design Studio", role: "Lead Designer", years: "2019-2024" },
            { company: "CreativeHub", role: "UI Designer", years: "2017-2019" }
        ],
        socials: {
            behance: "https://behance.net",
            linkedin: "https://linkedin.com"
        },
        portfolioProjects: ["Project Beta", "Project Gamma"]
    },
    {
        name: "Mike Rodriguez",
        role: "DevOps Engineer",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
        bio: "Infrastructure specialist ensuring smooth deployments and system reliability. Expert in cloud architecture and automation.",
        skills: ["Kubernetes", "AWS", "CI/CD", "Terraform", "Monitoring"],
        experience: [
            { company: "CloudSys", role: "DevOps Lead", years: "2021-2024" },
            { company: "TechOps Inc", role: "Systems Engineer", years: "2018-2021" }
        ],
        socials: {
            github: "https://github.com",
            linkedin: "https://linkedin.com"
        },
        portfolioProjects: ["Project Alpha", "Project Epsilon"]
    },
    {
        name: "Emma Watson",
        role: "Product Manager",
        photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
        bio: "Strategic product leader with a track record of delivering successful products. Bridging technology and business needs.",
        skills: ["Product Strategy", "Agile", "User Research", "Roadmapping", "Analytics"],
        experience: [
            { company: "ProductCo", role: "Senior PM", years: "2020-2024" },
            { company: "InnovateLab", role: "Product Manager", years: "2017-2020" }
        ],
        socials: {
            linkedin: "https://linkedin.com",
            twitter: "https://twitter.com"
        },
        portfolioProjects: ["Project Gamma", "Project Delta"]
    }
];

const dataportfolio = [{
    img: filmzone,
    title: "Project Alpha",
    tag1: "Lorem",
    tag2: "Ipsum",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    link: "#",
    category: "Web", // Added category
    // Detailed info
    year: "2024",
    duration: "3 months",
    role: "Lead Developer",
    team: ["2 Developers", "1 Designer", "1 Project Manager"],
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
    overview: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    challenge: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    solution: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    results: ["50% increase in performance", "100K+ users", "Award-winning design"]
},
{
    img: call,
    title: "Project Beta",
    tag1: "Dolor",
    tag2: "Sit",
    description: "Sed do eiusmod tempor incididunt ut labore et dolore.",
    link: "#",
    category: "Mobile",
    year: "2024",
    duration: "4 months",
    role: "Full Stack Developer",
    team: ["3 Developers", "2 Designers"],
    technologies: ["Vue.js", "Express", "MongoDB", "Redis"],
    overview: "Consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    challenge: "Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    solution: "Ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit.",
    results: ["40% faster load times", "Featured on Product Hunt", "10K+ downloads"]
},
{
    img: komparativistika,
    title: "Project Gamma",
    tag1: "Amet",
    tag2: "Consectetur",
    description: "Ut enim ad minim veniam, quis nostrud exercitation.",
    link: "#",
    category: "Web",
    year: "2023",
    duration: "6 months",
    role: "Frontend Lead",
    team: ["4 Developers", "1 Designer", "1 UX Researcher"],
    technologies: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    overview: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    challenge: "Totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto.",
    solution: "Beatae vitae dicta sunt explicabo nemo enim ipsam voluptatem quia voluptas sit aspernatur.",
    results: ["#1 on Product Hunt", "500K+ users", "Featured in TechCrunch"]
},
{
    img: ubtuit,
    title: "Project Delta",
    tag1: "Adipiscing",
    tag2: "Elit",
    description: "Duis aute irure dolor in reprehenderit in voluptate.",
    link: "#",
    category: "IoT",
    year: "2023",
    duration: "5 months",
    role: "Technical Lead",
    team: ["5 Developers", "2 Designers", "1 DevOps"],
    technologies: ["Angular", "NestJS", "MySQL", "Kubernetes"],
    overview: "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit.",
    challenge: "Sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat.",
    solution: "Voluptatem ut enim ad minima veniam quis nostrum exercitationem ullam corporis suscipit laboriosam.",
    results: ["Zero downtime migration", "200% ROI", "Industry award winner"]
},
{
    img: tahlil,
    title: "Project Epsilon",
    tag1: "Tempor",
    tag2: "Incididunt",
    description: "Excepteur sint occaecat cupidatat non proident.",
    link: "#",
    category: "Mobile",
    year: "2023",
    duration: "2 months",
    role: "Solo Developer",
    team: ["1 Developer", "1 Designer"],
    technologies: ["Svelte", "Firebase", "Stripe", "Vercel"],
    overview: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.",
    challenge: "Deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
    solution: "Similique sunt in culpa qui officia deserunt mollitia animi id est laborum et dolorum fuga.",
    results: ["$10K MRR in 30 days", "Featured on Indie Hackers", "4.9/5 rating"]
},

];

const contactConfig = {
    YOUR_EMAIL: "contact@company.com",
    YOUR_FONE: "+000 (00) 000-00-00",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi vehicula eu nunc et sollicitudin. Cras pulvinar, nisi at imperdiet pharetra. ",
    // creat an emailjs.com account 
    // check out this tutorial https://www.emailjs.com/docs/examples/reactjs/
    YOUR_SERVICE_ID: "service_id",
    YOUR_TEMPLATE_ID: "template_id",
    YOUR_USER_ID: "user_id",
};

const socialprofils = {
    github: "https://github.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
};
export {
    meta,
    dataabout,
    companyInfo,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
    team,
};