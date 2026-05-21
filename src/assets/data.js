import blog_banner from "./blog_banner.jpg";
import resume_bg2 from "./resume_bg2.webp";
import movie_banner from './movie_banner.jpg';

const navSection = [
	{ id: "home", title: "Home", link: "#home" },
	{ id: "about-me", title: "About Me", link: "#about-me" },
	{ id: "education", title: "Education", link: "#education" },
	{ id: "projects", title: "Projects", link: "#projects" },
	{ id: "contact-me", title: "Contact", link: "#contact-me" },
];

const skills = [
	{ name: "Java", level: "75%" },
	{ name: 'JavaScript', level: '70%' },
	{ name: "C", level: "80%" },
	{ name: "Python", level: "60%" },
	{ name: "React", level: "70%" },
	{ name: "Node.js", level: "70%" },
	{ name: "Express", level: "70%" },
	{ name: "MongoDB", level: "70%" },
	{ name: "HTML", level: "80%" },
	{ name: "CSS", level: "75%" },

];

const education = [
	{
		year: "2019- 2020",
		title: "High School",
		institute: "DC Lewis Memorial School",
		icon: "https://cdn-icons-png.flaticon.com/128/167/167707.png",
	},
	{
		year: "2021-2022",
		title: "Intermediate",
		institute: "DC Lewis Memorial School",
		icon: " https://cdn-icons-png.flaticon.com/128/2232/2232688.png",
	},
	{
		year: "2022-2026 (Pursuing)",
		title: "Bachelor of Technology (CSE)",
		institute: "Dr. APJ Abdual Kalam Technical University",
		icon: 'https://cdn-icons-png.flaticon.com/128/3135/3135768.png',
	}
];

const projectDetails = [
	
	{
		name: 'Resume Builder & Analyzer',
info: "Designed and developed an AI-powered MERN application for resume generation and ATS-based analysis. Integrated Gemini API to provide intelligent feedback on resume structure, keywords, and content quality. Built scalable APIs and dynamic frontend for real-time resume creation and editing.",
tech: ['React', 'Node', 'Express', 'MongoDB', 'Gemini API'],
bgImage: resume_bg2,
githubLink: 'https://github.com/Aryanjaiswal26/Resume-Builder-Analyzer.git'
	},
	{
		name: "BLOGGING WEBSITE",
		info: "A blogging platform built with MongoDB, Node, Express, React, and Tailwind,Users can explore blogs across various topics, comment, like, and reply on posts, as well as write and manage their own blogs with a modern text editor.",
		tech: ['React', 'Tailwind', 'Node', 'Express', 'MongoDB'],
		bgImage: blog_banner,
		githubLink: 'https://github.com/Aryanjaiswal26/Quick-Blog.git'
	},
	{
		name: "MOVIE MATE",
		info: "Movie Mate is a web-based movie ticket booking system where users can explore movies, view showtimes, and book tickets seamlessly. The platform features a clean and responsive design with EJS templates, and ensures smooth backend operations using Express.js and Node.js. Bookings and user data are securely stored in MongoDB for efficient management.",
		tech: ['MongoDB', 'EJS', 'Express', 'Node','Bootstrap'],
		bgImage: movie_banner,
		githubLink: 'https://github.com/Aryanjaiswal26/movie-ticket-booking.git'
	}
];

export { navSection, skills, education, projectDetails }
