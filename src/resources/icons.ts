import { IconType } from "react-icons";

import {
  HiArrowUp,
  HiArrowUpRight,
  HiOutlineLink,
  HiArrowTopRightOnSquare,
  HiEnvelope,
  HiCalendarDays,
  HiArrowRight,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineDocument,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineRocketLaunch,
  HiOutlineRss,
  HiSparkles,
  HiHeart,
} from "react-icons/hi2";

import {
  PiHouseDuotone,
  PiUserCircleDuotone,
  PiGridFourDuotone,
  PiBookBookmarkDuotone,
  PiImageDuotone,
  PiPaletteDuotone,
} from "react-icons/pi";

import {
  SiJavascript,
  SiNextdotjs,
  SiFigma,
  SiSupabase,
  SiPython,
  SiSvelte,
  SiTailwindcss,
  SiGit,
  SiPostgresql,
  SiVite,
  SiHtml5,
  SiCss,
  SiPytest,
  SiLinux,
  SiTypescript,
  SiClaude,
  SiEclipseide,
  SiWireshark,
  SiUbuntu,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { TbBinaryTree, TbBoxModel2, TbNetwork, TbArrowsSplit, TbDevices } from "react-icons/tb";

import { FaJava } from "react-icons/fa";

import {
  FaDiscord,
  FaGithub,
  FaLinkedin,
  FaX,
  FaThreads,
  FaInstagram,
  FaXTwitter,
  FaFacebook,
  FaPinterest,
  FaWhatsapp,
  FaReddit,
  FaTelegram,
} from "react-icons/fa6";

export const iconLibrary = {
  arrowUp: HiArrowUp,
  arrowUpRight: HiArrowUpRight,
  arrowRight: HiArrowRight,
  sparkle: HiSparkles,
  palette: PiPaletteDuotone,
  email: HiEnvelope,
  globe: HiOutlineGlobeAsiaAustralia,
  person: PiUserCircleDuotone,
  grid: PiGridFourDuotone,
  book: PiBookBookmarkDuotone,
  openLink: HiOutlineLink,
  calendar: HiCalendarDays,
  home: PiHouseDuotone,
  gallery: PiImageDuotone,
  discord: FaDiscord,
  eye: HiOutlineEye,
  eyeOff: HiOutlineEyeSlash,
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaX,
  twitter: FaXTwitter,
  threads: FaThreads,
  arrowUpRightFromSquare: HiArrowTopRightOnSquare,
  document: HiOutlineDocument,
  rocket: HiOutlineRocketLaunch,
  rss: HiOutlineRss,
  heartFilled: HiHeart,
  javascript: SiJavascript,
  nextjs: SiNextdotjs,
  supabase: SiSupabase,
  figma: SiFigma,
  java: FaJava,
  python: SiPython,
  svelte: SiSvelte,
  tailwind: SiTailwindcss,
  git: SiGit,
  postgresql: SiPostgresql,
  vite: SiVite,
  html: SiHtml5,
  css: SiCss,
  pytest: SiPytest,
  linux: SiLinux,
  typescript: SiTypescript,
  claude: SiClaude,
  eclipse: SiEclipseide,
  wireshark: SiWireshark,
  ubuntu: SiUbuntu,
  vscode: VscVscode,
  dsa: TbBinaryTree,
  oop: TbBoxModel2,
  network: TbNetwork,
  threads2: TbArrowsSplit,
  responsive: TbDevices,
  facebook: FaFacebook,
  pinterest: FaPinterest,
  whatsapp: FaWhatsapp,
  reddit: FaReddit,
  telegram: FaTelegram,
  instagram: FaInstagram,
} satisfies Record<string, IconType>;

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;

// Registers the names above with Once UI, so `<Icon name>` and every `icon`
// prop accept them and a typo is a type error.
declare module "@once-ui-system/core" {
  interface IconLibraryOverrides extends Record<IconName, true> {}
}
