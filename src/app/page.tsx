import { Viewfinder } from "@/components/home/Viewfinder";
import { Profile } from "@/components/profile/Profile";
import { Projects } from "@/components/projects/Projects";
import { Vision } from "@/components/vision/Vision";
import { Contact } from "@/components/contact/Contact";

export default function Home() {
  return (
    <main id="main">
      <Viewfinder />
      <Profile />
      <Projects />
      <Vision />
      <Contact />
    </main>
  );
}
