// src/app/[locale]/page.tsx
"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { GlobeAltIcon } from "@heroicons/react/24/outline";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FaTelegram, FaPhoneSquareAlt, FaGithubSquare, FaLinkedin, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function Home() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 bg-background/80 backdrop-blur-md z-10">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12 p-0 m-0">
              <AvatarImage src="/static/depa.ico" alt={t("members.Konstantin.full_name")} />
            </Avatar>
            <h1 className="text-2xl font-bold">{t("header.title")}</h1>
          </div>
          </Link>
          <div className="flex items-center space-x-4">
            <a href="#about" className="hover:underline">
              {t("header.about")}
            </a>
            <a href="#team" className="hover:underline">
              {t("header.team")}
            </a>
            <a href="#projects" className="hover:underline">
              {t("header.projects")}
            </a>
            <a href="#contact" className="hover:underline">
              {t("header.contact")}
            </a>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <GlobeAltIcon className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <Link href="/" locale="en">
                  <DropdownMenuItem>English</DropdownMenuItem>
                </Link>
                <Link href="/" locale="ru">
                  <DropdownMenuItem>Русский</DropdownMenuItem>
                </Link>
              </DropdownMenuContent>
            </DropdownMenu>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      {/* About Section */}
      <section id="about" className="py-20 container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">{t("about.title")}</h2>
        <p className="text-lg">{t("about.description")}</p>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-muted container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">{t("team.title")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          <Card key={1}>
            <CardHeader className="flex flex-col items-center">
              <Avatar className="w-24 h-24">
                <AvatarImage src="/static/konstantin.jpg" alt={t("members.Konstantin.full_name")} />
                <AvatarFallback>{t("members.Konstantin.full_name").split(" ").map(n => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <CardTitle className="mt-4">{t("members.Konstantin.full_name")}</CardTitle>
              <CardDescription>{t("members.Konstantin.role")}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center">{t("members.Konstantin.bio")}</p>
            </CardContent>
          </Card>
          <Card key={2}>
            <CardHeader className="flex flex-col items-center">
              <Avatar className="w-24 h-24">
                <AvatarImage src="/alexander.jpg" alt={t("members.Alexander.full_name")} />
                <AvatarFallback>{t("members.Alexander.full_name").split(" ").map(n => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <CardTitle className="mt-4">{t("members.Alexander.full_name")}</CardTitle>
              <CardDescription>{t("members.Alexander.role")}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center">{t("members.Alexander.bio")}</p>
            </CardContent>
          </Card>
          <Card key={3}>
            <CardHeader className="flex flex-col items-center">
              <Avatar className="w-24 h-24">
                <AvatarImage src="/bekzat.jpg" alt={t("members.Bekzat.full_name")} />
                <AvatarFallback>{t("members.Bekzat.full_name").split(" ").map(n => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <CardTitle className="mt-4">{t("members.Bekzat.full_name")}</CardTitle>
              <CardDescription>{t("members.Bekzat.role")}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center">{t("members.Bekzat.bio")}</p>
            </CardContent>
          </Card>
          <Card key={4}>
            <CardHeader className="flex flex-col items-center">
              <Avatar className="w-24 h-24">
                <AvatarImage src="/saltanat.jpg" alt={t("members.Saltanat.full_name")} />
                <AvatarFallback>{t("members.Saltanat.full_name").split(" ").map(n => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <CardTitle className="mt-4">{t("members.Saltanat.full_name")}</CardTitle>
              <CardDescription>{t("members.Saltanat.role")}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center">{t("members.Saltanat.bio")}</p>
            </CardContent>
          </Card>
          {/* {Object.entries(t("members")).map(([key, member], index) => (
            <Card key={index}>
              <CardHeader className="flex flex-col items-center">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={member.photo} alt={member.full_name} />
                  <AvatarFallback>{member.full_name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                </Avatar>
                <CardTitle className="mt-4">{member.full_name}</CardTitle>
                <CardDescription>{member.role}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center">{member.bio}</p>
              </CardContent>
            </Card>
          ))} */}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">{t("projects.title")}</h2>
        <div className="overflow-x-auto">
          <div className="flex gap-6 pb-4 min-w-max">
            <Card className="w-96 flex-shrink-0">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {t("projects.notSoFar.title")}
                  <span className="text-sm font-normal text-muted-foreground bg-muted px-2 py-1 rounded-full">
                    {t("projects.notSoFar.status")}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {t("projects.notSoFar.description")}
                </p>
                <div className="flex flex-col gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://github.com/NIS-Qostanai-Touhou-Doujin-Circle/nsf5-backend" target="_blank" rel="noopener noreferrer">
                      <FaGithub className="h-5 w-5"/> {t("projects.notSoFar.github")}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">{t("contact.title")}</h2>
        <p className="flex items-center gap-2"><MdEmail className="h-5 w-5"/><a href="mailto:team@notsofar.live">{t("contact.email")}</a></p>
        <p className="flex items-center gap-2"><FaPhoneSquareAlt className="h-5 w-5"/><a href="tel:+77082618406">{t("contact.phone")}</a></p>
        <p className="flex items-center gap-2"><FaTelegram className="h-5 w-5"/><a href="https://t.me/depa_team">{t("contact.telegram")}</a></p>
        <p className="flex items-center gap-2"><FaGithubSquare className="h-5 w-5"/><a href="https://github.com/NIS-Qostanai-Touhou-Doujin-Circle">{t("contact.github")}</a></p>
  <p className="flex items-center gap-2"><FaLinkedin className="h-5 w-5"/><a href="https://www.linkedin.com/company/108548960" target="_blank" rel="noopener noreferrer">{t("contact.linkedin")}</a></p>
        {/* Add form or more contacts here */}
      </section>

      {/* Footer */}
      <footer className="py-4 bg-background text-center">
        <p>{t("footer.copyright")}</p>
      </footer>
    </div>
  );
}