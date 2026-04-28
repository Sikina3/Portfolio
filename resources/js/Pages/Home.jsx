import Header from "../Components/Header";
import Hero from "../Sections/Hero";
import About from "../Sections/About";
import Services from "../Sections/Services";
import Project from "../Sections/Project";
import ProjectCTA from "../Sections/ProjectCTA";
import HappyClients from "../Sections/HappyClients";
import Testimonials from "../Sections/Testimonials";
import Contact from "../Sections/Contact";
import Box from '@mui/joy/Box';

export default function Home({ projects, skills, settings, testimonials, clients }) {
    return (
        <main>
            <Header settings={settings} />
            <Box>
                <Hero settings={settings} />
                <About settings={settings} />
                <Services skills={skills} />
                <Project projects={projects} />
                <ProjectCTA />
                <HappyClients clients={clients} />
                <Testimonials testimonials={testimonials} />
                <Contact settings={settings} />
            </Box>
        </main>
    );
}
