import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"; // Importing GitHub and Link icons
import { skillsImage } from "@/utils/skill-image";

function ProjectCard({
  image,
  title,
  githubLink,
  liveDemoLink,
  description,
  technologies = [], // Set default value to an empty array
}) {
  return (
    <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg px-4 py-6 rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 mx-auto">
      <div className="relative w-full h-32 sm:h-40 md:h-48 lg:h-56">
        <img loading="lazy"
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
      <div className="p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-semibold mb-2 text-center">
          {title}
        </h3>
        <div className="flex justify-center items-center space-x-4 mb-4">
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-800 transition-colors duration-300"
          >
            <FaGithub className="text-xl sm:text-2xl" />
          </a>
          <a
            href={liveDemoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-700 transition-colors duration-300"
          >
            <FaExternalLinkAlt className="text-xl sm:text-2xl" />
          </a>
        </div>
        <p className="text-gray-600 text-sm sm:text-base mb-4 text-center">
          {description}
        </p>
        {/* Only render if technologies is defined and is an array */}
        <div className="flex flex-wrap justify-center gap-2">
          {technologies &&
            technologies.length > 0 &&
            technologies.map((tech, index) => (
              <div key={index} className="h-6 md:h-8">
                <img loading="lazy"
                  src={skillsImage(tech) || "/default-image.png"} // Optional fallback for missing images
                  alt={tech}
                  width={40}
                  height={40}
                  className="h-full w-auto rounded-lg px-2"
                />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
