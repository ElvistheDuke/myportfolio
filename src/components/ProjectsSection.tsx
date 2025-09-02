import { ArrowUpOnSquareIcon } from "@heroicons/react/24/outline";
import cashapp from "../assets/cashapp.png";
import dynpy from "../assets/dynpy.png";
import kavod from "../assets/kavod.png";
import klop from "../assets/klop.png";
import megatron from "../assets/megatron.png";
import mushicom from "../assets/mushicom.png";
import { motion } from "framer-motion";

function ProjectsSection() {
  const projects = [
    {
      name: "Kavod Insights",
      description: "Landing Page for Kavod Insights",
      technologies: [
        "React",
        "Node.js",
        "Tailwind CSS",
        "Figma",
        "Vercel",
        "Git",
        "GitHub",
      ],
      link: "https://github.com/ElvistheDuke/kavod/tree/main",
      webLink: "https://www.kavodinsights.com/",
      image: kavod,
    },
    {
      name: "Megatron Workstation",
      description: "Parallax Scrolling Landing Page",
      technologies: [
        "React",
        "Node.js",
        "Tailwind CSS",
        "Vercel",
        "Git",
        "GitHub",
      ],
      link: "https://github.com/ElvistheDuke/megatron/tree/main",
      webLink: "https://megatron-mu.vercel.app/",
      image: megatron,
    },
    {
      name: "Klop",
      description: "Website for Klop",
      technologies: [
        "React",
        "Node.js",
        "Tailwind CSS",
        "Vercel",
        "Git",
        "GitHub",
      ],
      link: "https://github.com/ElvistheDuke/klop-app/tree/main",
      webLink: "https://klop-app.vercel.app/",
      image: klop,
    },
    {
      name: "MushiCom",
      description: "Free Message Chat room web app",
      technologies: [
        "React",
        "Node.js",
        "MongoDB",
        "Tailwind CSS",
        "Vercel",
        "Git",
        "GitHub",
        "Socket.io",
      ],
      link: "https://github.com/ElvistheDuke/my-chat/tree/main",
      webLink: "https://my-chat-sand-three.vercel.app/",
      image: mushicom,
    },
    {
      name: "Cashapp Clone",
      description: "Cashapp landing page Clone",
      technologies: [
        "React",
        "Node.js",
        "Tailwind CSS",
        "Vercel",
        "Git",
        "GitHub",
        "Figma",
      ],
      link: "https://github.com/ElvistheDuke/cashapp/tree/main",
      webLink: "https://cashapp-seven.vercel.app/",
      image: cashapp,
    },
    {
      name: "Dynpy Web Hosting",
      description: "Web hosting service landing page",
      technologies: [
        "React",
        "Node.js",
        "Tailwind CSS",
        "Vercel",
        "Git",
        "GitHub",
        "Figma",
      ],
      link: "https://github.com/ElvistheDuke/dynpy/tree/main",
      webLink: "https://dynpy.vercel.app/",
      image: dynpy,
    },
  ];

  return (
    <div className="container mx-auto px-2 pb-10">
      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className=" bg-[#f829564d] border-red-600 border bg-opacity-25 rounded-2xl text-white p-10"
      >
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-2xl font-extrabold"
        >
          Featured Projects
        </motion.p>
        <div className="flex gap-6 mt-6 pb-4 overflow-x-auto scrollbar">
          {projects.map((project, index) => (
            <motion.div
              className="flex-1 min-w-[400px] bg-red-900 border-red-600 border overflow-hidden rounded-xl"
              key={index}
            >
              <div className="h-60 bg-transparent flex justify-center items-center overflow-hidden">
                <img src={project.image} className="w-full h-full" alt="" />
              </div>
              <div className="p-4 flex flex-col gap">
                <p className="text-xl font-bold">{project.name}</p>
                <p className="text-lg opacity-80">{project.description}</p>
                <div className="flex gap-2 flex-wrap my-2">
                  {project.technologies.map((tech, techIndex) => (
                    <div
                      className="bg-purple-900 px-2 py-1 rounded-xl "
                      key={techIndex}
                    >
                      {tech}
                    </div>
                  ))}
                </div>
                <div className="flex mt-4">
                  <a
                    href={project.link}
                    target="_blank"
                    className="flex-1 cursor-pointer flex text-lg font-bold justify-center items-center border bg-white text-black hover:bg-red-600 rounded-xl py-2 mx-2"
                  >
                    <p>Code</p>
                  </a>
                  <a
                    href={project.webLink}
                    target="_blank"
                    className="flex-1 cursor-pointer gap-1 flex text-lg font-bold justify-center items-center border border-white text-white hover:bg-red-600 rounded-xl py-2 mx-2"
                  >
                    <p>Live</p>
                    <ArrowUpOnSquareIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default ProjectsSection;
