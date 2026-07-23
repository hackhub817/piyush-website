// @flow strict

import { personalData } from "@/utils/data/personal-data";
import { BsGithub, BsLinkedin } from "react-icons/bs";

import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode, SiGeeksforgeeks, SiHackerrank } from "react-icons/si";

function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-between py-4 lg:py-12">
      <img
        src="/hero.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute -top-[98px] -z-10"
      />

      <div className="grid grid-cols-1 items-center lg:grid-cols-2 lg:gap-12 gap-y-8">
        <div className="order-1 lg:order-1 flex flex-col items-start justify-center p-2 pb-20 md:pb-10 lg:pt-0">
          <h1 className="px-6 text-3xl font-bold leading-10 text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
            Hello, <br />
            This is <span className=" text-pink-500">{personalData.name}</span>
            {` , I'm a Professional `}
            <span className=" text-[#16f2b3]">{personalData.designation}</span>.
          </h1>

          <div className="my-12 px-6 flex items-center gap-5">
            <a
              href={personalData.github}
              target="_blank"
              className="transition-all text-pink-500 hover:scale-125 duration-300 px-1"
            >
              <BsGithub size={30} />
            </a>
            <a
              href={personalData.linkedIn}
              target="_blank"
              className="transition-all text-pink-500 hover:scale-125 duration-300 px-1"
            >
              <BsLinkedin size={30} />
            </a>

            <a
              href={personalData.leetcode}
              target="_blank"
              className="transition-all text-pink-500 hover:scale-125 duration-300 px-1"
            >
              <SiLeetcode size={30} />
            </a>
            <a
              href="https://auth.geeksforgeeks.org/user/piyushguptaji123/practice"
              target="_blank"
              className="transition-all text-pink-500 hover:scale-125 duration-300 px-1"
            >
              <SiGeeksforgeeks size={30} />
            </a>
            <a
              href="https://www.hackerrank.com/profile/sec_L_piyush"
              target="_blank"
              className="transition-all text-pink-500 hover:scale-125 duration-300"
            >
              <SiHackerrank size={30} />
            </a>
          </div>

          <div className="flex items-center gap-3 px-6">
            <a
              href="#contact"
              className="bg-gradient-to-r to-pink-500 from-violet-600 p-[1px] rounded-full transition-all duration-300 hover:from-pink-500 hover:to-violet-600"
            >
              <button className="px-3 text-xs md:px-8 py-3 md:py-4 bg-[#0d1224] rounded-full border-none text-center md:text-sm font-medium uppercase tracking-wider text-[#ffff] no-underline transition-all duration-200 ease-out  md:font-semibold flex items-center gap-1 hover:gap-3">
                <span>Contact me</span>
                <RiContactsFill size={16} />
              </button>
            </a>

            <a
              className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
              role="button"
              target="_blank"
              href={personalData.resume}
            >
              <span>Get Resume</span>
              <MdDownload size={16} />
            </a>
          </div>
        </div>

        <div className="order-2 lg:order-2 from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] shadow-[0_0_30px_0_rgba(168,85,247,0.15)]">
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>
          <div className="px-4 lg:px-8 py-5">
            <div className="flex flex-row space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-400"></div>
              <div className="h-3 w-3 rounded-full bg-orange-400"></div>
              <div className="h-3 w-3 rounded-full bg-green-200"></div>
            </div>
          </div>
          <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-3 lg:py-5">
            <code className="font-mono text-xs md:text-sm lg:text-[15px] leading-relaxed">
              <div className="blink">
                <span className="mr-2 text-pink-500">@RestController</span>
              </div>
              <div>
                <span className="mr-2 text-pink-500">@RequestMapping</span>
                <span className="mr-2 text-amber-300">
                  ("/api/v1/engineer")
                </span>
              </div>
              <div>
                <span className="mr-2 text-pink-500">public class</span>
                <span className="mr-2 text-green-400">ProfileController</span>
                <span className="text-white">{"{"}</span>
              </div>
              <div className="mt-2">
                <span className="ml-4 mr-2 text-pink-500">private final</span>
                <span className="mr-2 text-white">Developer</span>
                <span className="text-amber-300">piyush</span>
                <span className="text-white">;</span>
              </div>
              <div className="mt-2">
                <span className="ml-4 mr-2 text-pink-500">@Autowired</span>
              </div>
              <div>
                <span className="ml-4 mr-2 text-pink-500">public</span>
                <span className="mr-2 text-green-400">ProfileController</span>
                <span className="text-white">
                  (DeveloperService service) {"{"}
                </span>
              </div>
              <div>
                <span className="ml-8 mr-2 text-pink-500">this.</span>
                <span className="mr-2 text-white">
                  piyush = service.getProfile(
                </span>
                <span className="text-amber-300">"Piyush Gupta"</span>
                <span className="text-white">);</span>
              </div>
              <div>
                <span className="ml-4 text-white">{"}"}</span>
              </div>
              <div className="mt-2">
                <span className="ml-4 mr-2 text-pink-500">@GetMapping</span>
                <span className="mr-2 text-amber-300">("/skills")</span>
              </div>
              <div>
                <span className="ml-4 mr-2 text-pink-500">public</span>
                <span className="mr-2 text-white">
                  ResponseEntity&lt;List&lt;String&gt;&gt;
                </span>
                <span className="mr-2 text-green-400">getCoreTechStack</span>
                <span className="text-white">() {"{"}</span>
              </div>
              <div>
                <span className="ml-8 mr-2 text-pink-500">return</span>
                <span className="mr-2 text-white">
                  ResponseEntity.ok(List.of(
                </span>
              </div>
              <div>
                <span className="ml-12 text-amber-300">"Java"</span>
                <span className="text-white">, </span>
                <span className="text-amber-300">"Spring Boot"</span>
                <span className="text-white">, </span>
                <span className="text-amber-300">"Microservices"</span>
                <span className="text-white">, </span>
              </div>
              <div>
                <span className="ml-12 text-amber-300">"Kafka"</span>
                <span className="text-white">, </span>{" "}
                <span className="text-amber-300">"Redis"</span>
                <span className="text-white">, </span>
                <span className="text-amber-300">"Spring AI"</span>
                <span className="text-white">, </span>
              </div>
              <div>
                <span className="ml-12 text-amber-300">"Node.js"</span>
                <span className="text-white">, </span>
                <span className="text-amber-300">"React"</span>
                <span className="text-white">, </span>
                <span className="text-amber-300">"MongoDB"</span>
                <span className="text-white">, </span>
              </div>
              <div>
                <span className="ml-12 text-amber-300">"Docker"</span>
                <span className="text-white">, </span>
              </div>
              <div>
                <span className="ml-8 text-white">));</span>
              </div>
              <div>
                <span className="ml-4 text-white">{"}"}</span>
              </div>
              <div>
                <span className="text-white">{"}"}</span>
              </div>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
